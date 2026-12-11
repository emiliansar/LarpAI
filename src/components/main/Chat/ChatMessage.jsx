import style from './Chat.module.scss'
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Message, MessageContent } from "@/components/ui/message";
import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import { mermaid } from "@streamdown/mermaid";
import { math } from "@streamdown/math";
import "katex/dist/katex.min.css";

export function ChatMessage({ msg }) {
    const isUser = msg.from === "user";
    // const isTypeError = msg?.type == 'error';
    const [open, setOpen] = useState(false)

    const previewLength = 180
    const isLong = msg.text.length > previewLength
    const preview = `${msg.text.slice(0, previewLength)}...`

    if (msg.type === "IMAGE") {
        return (
            <Message>
                <MessageContent>
                    <Bubble
                        variant="ghost"
                        className="text-white"
                    >
                        <BubbleContent>
                            <img
                                className={style.MessagesList__Image}
                                src={`/api/images/${msg.images[0].fileName}`}
                                alt={msg.images[0].fileName}
                            />
                            <Collapsible open={open} onOpenChange={setOpen}>
                                <div>
                                    {open || !isLong ? (
                                        <Streamdown
                                            plugins={{
                                                code,
                                                mermaid,
                                                math
                                            }}
                                        >
                                            {msg.text}
                                        </Streamdown>
                                    ) : preview}
                                </div>
                                {isLong ? (
                                    <CollapsibleTrigger asChild>
                                        <Button
                                            variant="link"
                                            className="gap-1 p-0 text-muted-foreground"
                                        >
                                            {open ? "Скрыть" : "Показать ещё"}

                                            <ChevronDownIcon
                                                data-icon="inline-end"
                                                className="group-data-open/button:rotate-180"
                                            />
                                        </Button>
                                    </CollapsibleTrigger>
                                ) : null}
                            </Collapsible>
                        </BubbleContent>
                    </Bubble>
                </MessageContent>
            </Message>
        )
    }

    if (isUser) {
        return (
            <Message align="end">
                <MessageContent>
                    <Bubble variant="outline">
                        <BubbleContent>
                            <Collapsible open={open} onOpenChange={setOpen}>
                                <div>
                                    {open || !isLong ? (
                                        <Streamdown
                                            plugins={{
                                                code,
                                                mermaid,
                                                math
                                            }}
                                        >
                                            {msg.text}
                                        </Streamdown>
                                    ) : preview}
                                </div>
                                {isLong ? (
                                    <CollapsibleTrigger asChild>
                                        <Button
                                            variant="link"
                                            className="gap-1 p-0 text-muted-foreground"
                                        >
                                            {open ? "Скрыть" : "Показать ещё"}

                                            <ChevronDownIcon
                                                data-icon="inline-end"
                                                className="group-data-open/button:rotate-180"
                                            />
                                        </Button>
                                    </CollapsibleTrigger>
                                ) : null}
                            </Collapsible>
                        </BubbleContent>
                    </Bubble>
                </MessageContent>
            </Message>
        )
    }

    return (
        <Message>
            <MessageContent>
                <Bubble
                    variant={msg.type == 'ERROR' ? "destructive" : "ghost"}
                    className="text-white"
                >
                    <BubbleContent>
                        <Streamdown
                            plugins={{
                                code,
                                mermaid,
                                math
                            }}
                        >
                            {msg.text}
                        </Streamdown>
                    </BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}