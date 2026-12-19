import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Send, ArrowLeft, MessageSquare, Calendar, Flag, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import InterviewRequestDialog from "@/components/messaging/InterviewRequestDialog";
import ReportUserDialog from "@/components/moderation/ReportUserDialog";
import { useSeekerSubscription } from "@/contexts/SeekerSubscriptionContext";
import SeekerPaywallDialog from "@/components/subscription/SeekerPaywallDialog";
import MarkAsHiredButton from "@/components/messaging/MarkAsHiredButton";
import SafetyTipsBox from "@/components/profile/SafetyTipsBox";
import useLastActive from "@/hooks/useLastActive";

interface Conversation {
  id: string;
  seeker_user_id: string;
  helper_user_id: string;
  updated_at: string;
  last_activity: string;
  other_name: string;
  other_avatar: string | null;
  last_message?: string;
  unread_count: number;
}

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  read: boolean;
  created_at: string;
}

const Messages = () => {
  const { user, role, loading: authLoading } = useAuth();
  const { toast } = useToast();
  useLastActive();
  const [searchParams] = useSearchParams();
  const initialConvoId = searchParams.get("conversation");
  const appendMessage = (msg: Message) => {
    setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
    setConversations((prev) =>
      [...prev]
        .map((c) =>
          c.id === msg.conversation_id
            ? { ...c, last_message: msg.content, last_activity: msg.created_at }
            : c
        )
        .sort((a, b) => b.last_activity.localeCompare(a.last_activity))
    );
  };

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvo, setActiveConvo] = useState<string | null>(initialConvoId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [loadingConvos, setLoadingConvos] = useState(true);
  const [showInterview, setShowInterview] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { hasActiveSubscription } = useSeekerSubscription();
  const [showPaywall, setShowPaywall] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Open the conversation named in the link (e.g. from a notification)
  useEffect(() => {
    if (initialConvoId) setActiveConvo(initialConvoId);
  }, [initialConvoId]);

  // Load conversations
  useEffect(() => {
    if (!user) return;
    const loadConversations = async () => {
      const { data: convos, error: convoError } = await supabase
        .from("conversations")
        .select("*")
        .or(`seeker_user_id.eq.${user.id},helper_user_id.eq.${user.id}`)
        .order("updated_at", { ascending: false });

      if (convoError) {
        toast({ title: "Could not load conversations", description: convoError.message, variant: "destructive" });
      }

      if (!convos || convos.length === 0) {
        setConversations([]);
        setLoadingConvos(false);
        return;
      }

      const otherIds = convos.map((c) =>
        c.seeker_user_id === user.id ? c.helper_user_id : c.seeker_user_id
      );

      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, full_name, avatar_url")
        .in("user_id", otherIds);

      const profileMap = new Map(
        (profiles ?? []).map((p) => [p.user_id, p])
      );

      const enriched: Conversation[] = await Promise.all(
        convos.map(async (c) => {
          const otherId = c.seeker_user_id === user.id ? c.helper_user_id : c.seeker_user_id;
          const profile = profileMap.get(otherId);
          const [{ data: last }, { count }] = await Promise.all([
            supabase
              .from("messages")
              .select("content, created_at")
              .eq("conversation_id", c.id)
              .order("created_at", { ascending: false })
              .limit(1),
            supabase
              .from("messages")
              .select("id", { count: "exact", head: true })
              .eq("conversation_id", c.id)
              .neq("sender_id", user.id)
              .eq("read", false),
          ]);
          return {
            ...c,
            other_name: profile?.full_name ?? "User",
            other_avatar: profile?.avatar_url ?? null,
            last_message: last?.[0]?.content,
            last_activity: last?.[0]?.created_at ?? c.updated_at,
            unread_count: count ?? 0,
          };
        })
      );
      enriched.sort((a, b) => b.last_activity.localeCompare(a.last_activity));

      setConversations(enriched);
      setLoadingConvos(false);
    };
    loadConversations();
  }, [user]);

  // Load messages for active conversation
  useEffect(() => {
    if (!activeConvo || !user) return;
    const loadMessages = async () => {
      setMessages([]);
      setLoadError(null);
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", activeConvo)
        .order("created_at", { ascending: true });
      if (error) {
        setLoadError(error.message);
        return;
      }
      setMessages((prev) => {
        const loaded = (data as Message[]) ?? [];
        const ids = new Set(loaded.map((m) => m.id));
        return [...loaded, ...prev.filter((m) => m.conversation_id === activeConvo && !ids.has(m.id))];
      });

      // Mark unread messages as read
      await supabase
        .from("messages")
        .update({ read: true })
        .eq("conversation_id", activeConvo)
        .neq("sender_id", user.id)
        .eq("read", false);
      setConversations((prev) =>
        prev.map((c) => (c.id === activeConvo ? { ...c, unread_count: 0 } : c))
      );
    };
    loadMessages();
  }, [activeConvo, user]);

  // Realtime subscription for messages
  useEffect(() => {
    if (!activeConvo) return;
    const channel = supabase
      .channel(`messages-${activeConvo}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${activeConvo}`,
        },
        (payload) => {
          appendMessage(payload.new as Message);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConvo]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !activeConvo || !user || sending) return;
    // Gate seekers without subscription
    if ((role === "seeker" || role === "admin") && !hasActiveSubscription) {
      setShowPaywall(true);
      return;
    }
    setSending(true);
    const { data: sent, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: activeConvo,
        sender_id: user.id,
        content: newMessage.trim(),
      })
      .select()
      .single();
    if (error) {
      toast({ title: "Failed to send", description: error.message, variant: "destructive" });
    } else {
      // Show it straight away instead of waiting for the live update
      if (sent) appendMessage(sent as Message);
      setNewMessage("");
    }
    setSending(false);
  };

  const activeConversation = conversations.find((c) => c.id === activeConvo);
  const activeHelperUserId = activeConversation
    ? activeConversation.helper_user_id
    : null;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <p className="text-muted-foreground">Please sign in to view messages.</p>
          <Button asChild className="mt-4">
            <Link to="/auth">Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-6">
        <h1 className="font-display text-2xl font-bold text-foreground mb-4">Messages</h1>

        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 h-[calc(100vh-200px)]">
          {/* Conversation List */}
          <Card className={`overflow-hidden ${activeConvo ? "hidden md:block" : ""}`}>
            <ScrollArea className="h-full">
              {loadingConvos ? (
                <div className="p-4 text-center text-muted-foreground text-sm">Loading...</div>
              ) : conversations.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground text-sm">
                  <MessageSquare className="mx-auto h-8 w-8 mb-2 opacity-30" />
                  No conversations yet.
                  {(role === "seeker" || role === "admin") && (
                    <p className="mt-1">
                      <Link to="/browse" className="text-primary hover:underline">
                        Browse helpers
                      </Link>{" "}
                      to start a conversation.
                    </p>
                  )}
                </div>
              ) : (
                conversations.map((convo) => (
                  <button
                    key={convo.id}
                    onClick={() => setActiveConvo(convo.id)}
                    className={`w-full flex items-center gap-3 p-4 text-left transition-colors hover:bg-muted/50 border-b ${
                      activeConvo === convo.id ? "bg-muted" : ""
                    }`}
                  >
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
                      {convo.other_avatar ? (
                        <img src={convo.other_avatar} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm font-bold text-muted-foreground/50">
                          {convo.other_name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className={`text-sm text-foreground truncate ${convo.unread_count > 0 ? "font-bold" : "font-medium"}`}>
                          {convo.other_name}
                        </p>
                        <p className="shrink-0 text-xs text-muted-foreground">
                          {format(new Date(convo.last_activity), "MMM d, HH:mm")}
                        </p>
                      </div>
                      <p className={`text-xs truncate ${convo.unread_count > 0 ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                        {convo.last_message ?? "No messages yet"}
                      </p>
                    </div>
                    {convo.unread_count > 0 && (
                      <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                        {convo.unread_count}
                      </span>
                    )}
                  </button>
                ))
              )}
            </ScrollArea>
          </Card>

          {/* Message Area */}
          <Card className={`flex-col overflow-hidden ${activeConvo ? "flex" : "hidden md:flex"}`}>
            {!activeConvo ? (
              <div className="flex flex-1 items-center justify-center text-muted-foreground text-sm">
                Select a conversation to start messaging
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="flex items-center gap-3 border-b p-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden"
                    onClick={() => setActiveConvo(null)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="font-medium text-foreground">
                    {activeConversation?.other_name}
                  </h2>
                  <div className="ml-auto flex gap-2">
                    {(role === "seeker" || role === "admin") && activeHelperUserId && (
                      hasActiveSubscription ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowInterview(true)}
                          className="gap-1"
                        >
                          <Calendar className="h-4 w-4" /> Book Interview
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowPaywall(true)}
                          className="gap-1"
                        >
                          <Lock className="h-4 w-4" /> Book Interview
                        </Button>
                      )
                    )}
                    {activeConversation && (
                      <>
                        <MarkAsHiredButton
                          conversationId={activeConvo!}
                          helperUserId={activeConversation.helper_user_id}
                          seekerUserId={activeConversation.seeker_user_id}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowReport(true)}
                          className="gap-1 text-muted-foreground"
                        >
                          <Flag className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-3">
                    {loadError && (
                      <p className="text-center text-sm text-destructive">
                        Could not load messages: {loadError}
                      </p>
                    )}
                    {!loadError && messages.length === 0 && (
                      <p className="text-center text-sm text-muted-foreground">
                        No messages yet. Say hello to start the conversation.
                      </p>
                    )}
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender_id === user.id ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                            msg.sender_id === user.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <p>{msg.content}</p>
                          <p className={`mt-1 text-[10px] ${
                            msg.sender_id === user.id ? "text-primary-foreground/60" : "text-muted-foreground"
                          }`}>
                            {format(new Date(msg.created_at), "HH:mm")}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="border-t p-3 flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  />
                  <Button onClick={handleSend} disabled={sending || !newMessage.trim()} size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Safety Tips */}
                <div className="px-4 pb-2">
                  <SafetyTipsBox />
                </div>
              </>
            )}
          </Card>
        </div>

        {/* Interview Dialog */}
        {showInterview && activeHelperUserId && activeConvo && (
          <InterviewRequestDialog
            open={showInterview}
            onClose={() => setShowInterview(false)}
            helperUserId={activeHelperUserId}
            conversationId={activeConvo}
          />
        )}

        {/* Report Dialog */}
        {showReport && activeConversation && (
          <ReportUserDialog
            open={showReport}
            onClose={() => setShowReport(false)}
            reportedUserId={
              activeConversation.seeker_user_id === user.id
                ? activeConversation.helper_user_id
                : activeConversation.seeker_user_id
            }
            contextType="message"
            contextId={activeConvo ?? undefined}
          />
        )}

        <SeekerPaywallDialog open={showPaywall} onClose={() => setShowPaywall(false)} />
      </div>
    </div>
  );
};

export default Messages;
