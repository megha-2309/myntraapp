import { ArrowLeft, Bell, Calendar, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";

const notifications = [
    {
        id: 1,
        title: "Order Shipped! 🚚",
        message: "Your order #12345 has been shipped and will reach you by Monday.",
        time: "2 hours ago",
        type: "order",
        unread: true,
    },
    {
        id: 2,
        title: "Flash Sale Alert! ⚡",
        message: "Get up to 70% off on premium brands. Offer ends tonight!",
        time: "5 hours ago",
        type: "promo",
        unread: true,
    },
    {
        id: 3,
        title: "Items in your Cart 🛒",
        message: "Don't miss out! Your favorites are selling fast. Checkout now.",
        time: "1 day ago",
        type: "reminder",
        unread: false,
    },
    {
        id: 4,
        title: "New Collection Launch 👕",
        message: "Check out the latest Summer 2024 collection now live on Myntra.",
        time: "2 days ago",
        type: "promo",
        unread: false,
    },
];

const Notifications = () => {
    const navigate = useNavigate();

    return (
        <MobileLayout>
            <header className="sticky top-0 z-40 bg-card border-b border-border py-4 px-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-foreground" />
                    </button>
                    <h1 className="font-bold text-xl text-foreground">Notifications</h1>
                </div>
            </header>

            <div className="pb-24">
                {notifications.length > 0 ? (
                    <div className="divide-y divide-border">
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`p-4 flex items-start gap-4 transition-colors cursor-pointer hover:bg-muted/50 ${notification.unread ? "bg-primary/5" : ""
                                    }`}
                            >
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notification.unread ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                                    }`}>
                                    <Bell className="w-5 h-5" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className={`text-sm font-semibold ${notification.unread ? "text-foreground" : "text-muted-foreground"}`}>
                                            {notification.title}
                                        </h3>
                                        <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                                            {notification.time}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {notification.message}
                                    </p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground/50 self-center" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                            <Bell className="w-10 h-10 text-muted-foreground/30" />
                        </div>
                        <h2 className="text-lg font-bold text-foreground mb-2">No Notifications Yet</h2>
                        <p className="text-sm text-muted-foreground uppercase tracking-wide">
                            WE'LL NOTIFY YOU WHEN SOMETHING ARRIVES.
                        </p>
                    </div>
                )}
            </div>
        </MobileLayout>
    );
};

export default Notifications;
