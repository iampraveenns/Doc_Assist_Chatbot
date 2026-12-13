"use client";

import { useState, Fragment } from "react";
import { useChat } from "@ai-sdk/react";
import { Streamdown } from "streamdown";

import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "./../../components/ai-elements/prompt-input";
import {
  Message,
  MessageContent,
} from "./../../components/ai-elements/message";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "./../../components/ai-elements/conversation";
import { Spinner } from "./../../components/ui/spinner";

export default function RAGChatBot() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const handleSubmit = (message: PromptInputMessage) => {
    if (!message.text.trim()) return;
    sendMessage({ text: message.text });
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full h-[calc(100vh)]">
      <div className="flex flex-col h-full">
        <Conversation className="h-full">
          <ConversationContent>
            {messages.map((message) => (
              <div key={message.id}>
                {message.parts.map((part, i) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <Fragment key={`${message.id}-${i}`}>
                          <Message from={message.role}>
                            <MessageContent>
                              <Streamdown>{part.text}</Streamdown>
                            </MessageContent>
                          </Message>
                        </Fragment>
                      );
                    default:
                      return null;
                  }
                })}
              </div>
            ))}
            {(status === "submitted" || status === "streaming") && <Spinner />}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <PromptInput onSubmit={handleSubmit} className="mt-4">
          <PromptInputBody>
            <PromptInputTextarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What would you like to know?"
              className="min-h-10 py-2.5 leading-normal"
            />
          </PromptInputBody>
          <div className="flex items-center justify-between gap-2 p-2">
            <PromptInputTools />
            <PromptInputSubmit
              disabled={!input.trim() && !status}
              status={status}
            />
          </div>
        </PromptInput>
      </div>
    </div>
  );
}
