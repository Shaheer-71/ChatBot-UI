import Message from "./Message";
import TypingIndicator from "./TypingIndicator";
import WelcomeScreen from "../common/WelcomeScreen";
import useAutoScroll from "../../hooks/useAutoScroll";

export default function MessageList({ messages, isTyping, onSuggestion }) {
    const bottomRef = useAutoScroll([messages, isTyping]);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="max-w-[780px] mx-auto px-4 sm:px-6 py-4 min-h-full flex flex-col">
                {messages.length === 0 ? (
                    <WelcomeScreen onSuggestion={onSuggestion} />
                ) : (
                    <>
                        <div className="flex-1" />
                        <div className="space-y-4 pb-2">
                            {messages.map((msg, i) => (
                                <Message key={msg.id} msg={msg} index={i} />
                            ))}
                            {isTyping && <TypingIndicator />}
                        </div>
                        <div ref={bottomRef} className="h-1" />
                    </>
                )}
            </div>
        </div>
    );
}