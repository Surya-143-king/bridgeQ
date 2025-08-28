import { Header } from "@/components/header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Paperclip, SendHorizontal, Phone, Video } from "lucide-react";

const conversations = [
  { name: 'Alice from QuantumLeap', lastMessage: 'Sounds great, let\'s chat tomorrow.', time: '10:42 AM', unread: 2, avatar: 'https://picsum.photos/100?random=5' },
  { name: 'Bob from Innovatech', lastMessage: 'Can you send over your portfolio?', time: '9:15 AM', unread: 0, avatar: 'https://picsum.photos/100?random=6' },
  { name: 'Charlie @ Rigetti', lastMessage: 'We were impressed with your profile.', time: 'Yesterday', unread: 0, avatar: 'https://picsum.photos/100?random=7' },
  { name: 'David from AI Forge', lastMessage: 'Just checking in on the project.', time: '3d ago', unread: 0, avatar: 'https://picsum.photos/100?random=8' },
];

const messages = [
    { sender: 'other', text: 'Hey there! We saw your profile on BridgeQ and were very impressed with your quantum computing projects.' },
    { sender: 'me', text: 'Hi Alice, thanks for reaching out! I\'m very interested in the Quantum Engineer role at QuantumLeap.' },
    { sender: 'other', text: 'Excellent! Would you be available for a brief introductory call sometime this week to discuss your experience further?' },
    { sender: 'me', text: 'Absolutely. How about Thursday at 2 PM EST?'},
    { sender: 'other', text: 'Sounds great, let\'s chat tomorrow.'},
]

export default function MessagesPage() {
  return (
    <>
      <Header title="Messages" />
      <div className="h-[calc(100vh-4rem)]">
        <Card className="h-full m-4 md:m-8 rounded-lg">
            <div className="h-full grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr]">
                <div className="border-r flex flex-col">
                    <div className="p-4 border-b">
                        <Input placeholder="Search messages..."/>
                    </div>
                    <ScrollArea className="flex-1">
                        {conversations.map((conv, i) => (
                             <div key={i} className={cn("flex items-center gap-3 p-4 cursor-pointer hover:bg-secondary", i === 0 && "bg-secondary")}>
                                <Avatar>
                                    <AvatarImage src={conv.avatar} data-ai-hint="user avatar"/>
                                    <AvatarFallback>{conv.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <p className="font-semibold truncate">{conv.name}</p>
                                    <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                                </div>
                                <div className="text-xs text-muted-foreground text-right">
                                    <p>{conv.time}</p>
                                    {conv.unread > 0 && (
                                        <div className="mt-1 ml-auto w-5 h-5 flex items-center justify-center bg-primary text-primary-foreground rounded-full text-xs">
                                            {conv.unread}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </ScrollArea>
                </div>
                <div className="flex flex-col h-full">
                    <div className="p-4 border-b flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <Avatar>
                                <AvatarImage src={conversations[0].avatar} data-ai-hint="user avatar" />
                                <AvatarFallback>{conversations[0].name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{conversations[0].name}</p>
                                <p className="text-sm text-green-500">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon"><Phone /></Button>
                            <Button variant="ghost" size="icon"><Video /></Button>
                        </div>
                    </div>
                    <ScrollArea className="flex-1 bg-muted/30">
                        <div className="p-6 space-y-4">
                            {messages.map((msg, i) => (
                                <div key={i} className={cn("flex", msg.sender === 'me' ? 'justify-end' : 'justify-start')}>
                                    <div className={cn("max-w-xs lg:max-w-md rounded-2xl p-3 text-sm",
                                        msg.sender === 'me' ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-card text-card-foreground border rounded-bl-none'
                                    )}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="p-4 border-t bg-card">
                        <div className="relative">
                            <Input placeholder="Type a message..." className="pr-24"/>
                            <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
                                <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5"/></Button>
                                <Button size="sm"><SendHorizontal className="h-4 w-4"/></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
      </div>
    </>
  )
}
