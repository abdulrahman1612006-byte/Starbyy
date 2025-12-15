class StarbyBot {
    constructor(uiHandler) {
        this.ui = uiHandler;
        this.state = 'INIT';
        this.order = {};
        this.user = CONTEXT.user;
        this.delivery = null;
    }

    start() {
        // Step 1: Entry Point
        this.ui.showTyping();
        setTimeout(() => {
            this.ui.addMessage("Hi 👋 I’m *Starby*, your personal Starbucks barista in Dubai ☕\nI can help you order, discover drinks, earn rewards, or just keep you company.", 'bot');
            this.stepEntryOptions();
        }, 1000);
    }

    stepEntryOptions() {
        this.ui.showTyping();
        setTimeout(() => {
            this.ui.addMessage("What would you like to do?", 'bot');
            this.ui.setQuickReplies([
                { label: "Order My Usual", action: "usual_check" },
                { label: "Recommend a Drink", action: "recommend_hub" },
                { label: "Health Suggestion", action: "health_hub" },
                { label: "Play Game/Quiz", action: "quiz_hub" }
            ]);
        }, 800);
    }

    handleAction(action, label) {
        this.ui.addMessage(label, 'user');
        this.ui.clearQuickReplies();
        this.ui.showTyping();

        // Router
        setTimeout(() => {
            if (action.startsWith('order_conf_')) {
                const drinkId = action.split('_')[2];
                this.confirmOrder(MENU.drinks.find(d => d.id === drinkId) || MENU.favorites[0]);
                return;
            }

            switch (action) {
                // ENTRY
                case 'usual_check':
                    this.stepUsualCheck();
                    break;
                case 'recommend_hub':
                    this.stepRecommendHub();
                    break;
                case 'health_hub':
                    this.stepHealthHub();
                    break;
                case 'quiz_hub':
                    this.stepQuizHub();
                    break;
                case 'start':
                    this.stepEntryOptions();
                    break;

                // HEALTH FLOW
                case 'health_insomnia':
                    this.filterMenuByTag('insomnia-safe', "For a restful night 🌙, I recommend:");
                    break;
                case 'health_anxiety':
                    this.filterMenuByTag('anxiety-safe', "To keep things calm 🧘, try:");
                    break;
                case 'health_pregnancy':
                    this.filterMenuByTag('pregnancy-safe', "Here are some safe & delicious options 🤰:");
                    break;

                // RECOMMEND FLOW
                case 'rec_calories':
                    this.stepCalorieInput();
                    break;
                case 'rec_spotify':
                    this.stepSpotifyMock();
                    break;
                case 'rec_browse':
                    this.showMenu();
                    break;

                // CALORIES
                case 'cal_low':
                    this.filterMenuByTag('low-cal', "Here are drinks under 100kcal 🍃:");
                    break;
                case 'cal_med':
                    this.ui.addMessage("Most of our menu fits here! Reviewing...", 'bot');
                    this.showMenu();
                    break;

                // SPOTIFY
                case 'spot_conn':
                    this.simulateSpotifyAnalysis();
                    break;

                // ORDER FLOW
                case 'order_confirmed_act':
                    this.stepOrderType();
                    break;
                case 'type_pickup':
                    this.stepStoreSelect();
                    break;
                case 'type_delivery':
                    this.stepDeliverySelect();
                    break;
                case 'store_selected':
                    this.stepPickupTime();
                    break;
                case 'del_selected':
                    this.delivery = DELIVERY_PROVIDERS[0]; // Simplified default
                    this.stepDeliveryTime();
                    break;

                // FINALIZATION
                case 'time_now':
                    this.finalizeOrder();
                    break;
                case 'track_order':
                    this.ui.addMessage("🚚 *Driver is on the way!* (Mock Tracking)", 'bot');
                    break;

                default:
                    this.ui.addMessage("Working on that feature! 🛠️", 'bot');
                    this.stepEntryOptions();
            }
        }, 800);
    }

    // --- STEPS ---

    stepUsualCheck() {
        const fav = MENU.favorites[0];
        this.ui.addMessage(`Your usual is *${fav.name}* with ${fav.milk}. Repeat this order?`, 'bot');
        this.ui.setQuickReplies([
            { label: "Yes, Place Order", action: "order_conf_" + fav.id },
            { label: "Modify", action: "recommend_hub" },
            { label: "Cancel", action: "start" }
        ]);
    }

    stepRecommendHub() {
        this.ui.addMessage("Let’s find the perfect drink! 🧐", 'bot');
        this.ui.setQuickReplies([
            { label: "Health Needs", action: "health_hub" },
            { label: "Set Calories", action: "rec_calories" },
            { label: "Connect Spotify", action: "rec_spotify" },
            { label: "Browse Menu", action: "rec_browse" }
        ]);
    }

    stepHealthHub() {
        this.ui.addMessage("Do you have any preferences or conditions I should consider?", 'bot');
        this.ui.setQuickReplies([
            { label: "Insomnia / Late Night", action: "health_insomnia" },
            { label: "Anxiety / Jitters", action: "health_anxiety" },
            { label: "Pregnancy", action: "health_pregnancy" },
            { label: "None / Skip", action: "recommend_hub" }
        ]);
    }

    stepCalorieInput() {
        this.ui.addMessage("Set your calorie goal:", 'bot');
        this.ui.setQuickReplies([
            { label: "Low (< 100 kcal)", action: "cal_low" },
            { label: "Standard (< 300 kcal)", action: "cal_med" },
            { label: "Indulgent (Any)", action: "rec_browse" }
        ]);
    }

    stepSpotifyMock() {
        this.ui.addMessage("🎵 Listening to your vibe...", 'bot');
        this.ui.setQuickReplies([
            { label: "Connect Spotify", action: "spot_conn" },
            { label: "Skip", action: "recommend_hub" }
        ]);
    }

    simulateSpotifyAnalysis() {
        this.ui.addMessage("🎧 You're listening to *Lo-Fi Beats*.", 'bot');
        setTimeout(() => {
            this.ui.addMessage("Chill vibes detected. I recommend the *Iced Spanish Latte* for a smooth afternoon.", 'bot');
            this.ui.setQuickReplies([
                { label: "View Iced Spanish Latte", action: "order_conf_d1" },
                { label: "Try something else", action: "recommend_hub" }
            ]);
        }, 1000);
    }

    stepQuizHub() {
        this.ui.addMessage("Let's play a quick game for rewards! 🌟", 'bot');
        this.ui.setQuickReplies([
            { label: "Coffee Trivia", action: "quiz_trivia" }, // Placeholder action
            { label: "Back", action: "start" }
        ]);
    }

    // --- HELPERS ---

    filterMenuByTag(tag, introMsg) {
        this.ui.addMessage(introMsg, 'bot');
        const matches = MENU.drinks.filter(d => d.tags.includes(tag));

        let msg = "";
        matches.forEach(d => {
            msg += `• *${d.name}* (${d.calories} kcal)\n`;
        });
        if (matches.length === 0) msg = "No exact matches, but here is our full menu.";
        this.ui.addMessage(msg, 'bot');

        // Buttons for first 2 matches
        const replies = matches.slice(0, 3).map(d => ({
            label: `Order ${d.name.split(' ').slice(-1)[0]}`, // Short name
            action: `order_conf_${d.id}`
        }));
        replies.push({ label: "Back", action: "recommend_hub" });
        this.ui.setQuickReplies(replies);
    }

    showMenu() {
        let msg = "Menu:\n";
        MENU.drinks.forEach(d => msg += `• ${d.name}\n`);
        this.ui.addMessage(msg, 'bot');
        const replies = MENU.drinks.map(d => ({
            label: d.name,
            action: `order_conf_${d.id}`
        }));
        replies.push({ label: "Back", action: "recommend_hub" });
        this.ui.setQuickReplies(replies);
    }

    confirmOrder(item) {
        this.order = item;
        this.ui.addMessage(`Here’s your drink:\n\n🍹 *${item.name}*\n🔥 ${item.calories} kcal\n🌱 ${item.tags.includes('caffeine-free') ? 'No Caffeine' : 'Contains Caffeine'}`, 'bot');
        this.ui.setQuickReplies([
            { label: "Confirm", action: "order_confirmed_act" },
            { label: "Modify", action: "recommend_hub" },
            { label: "Cancel", action: "start" }
        ]);
    }

    stepOrderType() {
        this.ui.addMessage("How would you like to get your drink?", 'bot');
        this.ui.setQuickReplies([
            { label: "Pick Up", action: "type_pickup" },
            { label: "Delivery", action: "type_delivery" }
        ]);
    }

    stepStoreSelect() {
        this.ui.addMessage("Choose your store:", 'bot');
        const replies = STORES.map(s => ({
            label: s.name,
            action: 'store_selected'
        }));
        this.ui.setQuickReplies(replies);
    }

    stepDeliverySelect() {
        this.ui.addMessage("Choose delivery service:", 'bot');
        const replies = DELIVERY_PROVIDERS.map(p => ({
            label: `${p.name} (${p.eta})`,
            action: 'del_selected'
        }));
        this.ui.setQuickReplies(replies);
    }

    stepPickupTime() {
        this.ui.addMessage("When are you coming?", 'bot');
        this.ui.setQuickReplies([
            { label: "Now", action: "time_now" },
            { label: "10 mins", action: "time_now" }
        ]);
    }

    stepDeliveryTime() {
        this.ui.addMessage(`Estimated Delivery: **25-30 mins** via Talabat.`, 'bot');
        this.ui.setQuickReplies([
            { label: "Confirm Order", action: "time_now" },
            { label: "Change Provider", action: "type_delivery" }
        ]);
    }

    finalizeOrder() {
        this.ui.addMessage("Order placed✅.", 'bot');
        setTimeout(() => {
            this.ui.addMessage(`🎉 **Order Confirmed!**\nOrder #: #DUB-4582\n\nTrack your order or play a game while you wait?`, 'bot');
            this.ui.setQuickReplies([
                { label: "Track Order", action: "track_order" },
                { label: "Share (Get Points)", action: "quiz_hub" },
                { label: "Main Menu", action: "start" }
            ]);
        }, 1200);
    }
}
