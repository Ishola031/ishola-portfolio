"use client";

import { useEffect, useState } from "react";
import { FiBell, FiBellOff, FiCheckCircle } from "react-icons/fi";
import api from "../../lib/api";

function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; i++) {
        outputArray[i] = rawData.charCodeAt(i);
    }

    return outputArray;
}

export default function PushNotificationSettings() {
    const [supported, setSupported] = useState(false);
    const [enabled, setEnabled] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (typeof window === "undefined" || !("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
            return;
        }

        setSupported(true);

        const checkSubscription = async () => {
            try {
                const registration = await navigator.serviceWorker.register("/service-worker.js");
                const subscription = await registration.pushManager.getSubscription();
                setEnabled(Boolean(subscription));
            } catch (err) {
                console.error("Push setup error:", err);
            }
        };

        checkSubscription();
    }, []);

    
    const enableNotifications = async () => {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const permission = await Notification.requestPermission();

            if (permission !== "granted") {
                throw new Error(
                    "Notification permission was not granted. Allow notifications in your browser settings."
                );
            }

            const registration = await navigator.serviceWorker.register(
                "/service-worker.js"
            );

            const { data } = await api.get("/api/notifications/public-key/");

            if (!data.public_key) {
                throw new Error("VAPID public key is missing.");
            }

            let subscription = await registration.pushManager.getSubscription();

            if (subscription) {
                // Remove the old subscription so it can be recreated
                // using the current VAPID public key.
                await subscription.unsubscribe();
                subscription = null;
            }

            subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(data.public_key),
            });

            const subscriptionData = subscription.toJSON();

            await api.post(
                "/api/notifications/subscribe/",
                subscriptionData
            );

            setEnabled(true);
            setMessage("Push notifications have been enabled successfully.");

        } catch (err) {
            console.error("Enable push error:", err);

            setError(
                err.response?.data?.detail ||
                err.message ||
                "Could not enable push notifications."
            );
        } finally {
            setLoading(false);
        }
    };


    const disableNotifications = async () => {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const registration = await navigator.serviceWorker.getRegistration("/");

            const subscription = await registration?.pushManager.getSubscription();

            if (subscription) {
                await api.post("/api/notifications/unsubscribe/", { endpoint: subscription.endpoint });
                await subscription.unsubscribe();
            }

            setEnabled(false);
            setMessage("Push notifications have been disabled.");
        } catch (err) {
            console.error("Disable push error:", err);
            setError(
                err.response?.data?.detail ||
                err.message ||
                "Could not disable push notifications."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="rounded-2xl border border-[#1d2a23] bg-[#111915] p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88]">
                        <FiBell size={22} />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Browser Push Notifications
                        </h3>

                        <p className="mt-1 max-w-xl text-sm leading-6 text-[#94a39a]">
                            Receive an instant browser notification whenever
                            someone submits a message through your portfolio
                            contact form.
                        </p>

                        <div className="mt-3 flex items-center gap-2 text-sm">
                            {enabled ? (
                                <>
                                    <FiCheckCircle className="text-[#01bb88]" />
                                    <span className="text-[#01bb88]">
                                        Enabled on this browser
                                    </span>
                                </>
                            ) : (
                                <>
                                    <FiBellOff className="text-[#94a39a]" />
                                    <span className="text-[#94a39a]">
                                        Disabled on this browser
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {supported && (
                    <button type="button"
                        onClick={enabled ? disableNotifications : enableNotifications}
                        disabled={loading}
                        className={`shrink-0 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            enabled
                                ? "border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                                : "bg-[#01bb88] text-[#06120d] hover:bg-[#00a879]"
                        }`}
                    >
                        {loading ? "Please wait..." : enabled 
                                                    ? "Disable Notifications" 
                                                    : "Enable Notifications"}
                    </button>
                )}
            </div>

            {!supported && (
                <p className="mt-4 text-sm text-amber-400">
                    Push notifications are not supported by this browser.
                </p>
            )}

            {message && (
                <p className="mt-4 text-sm text-[#01bb88]">
                    {message}
                </p>
            )}

            {error && (
                <p className="mt-4 text-sm text-red-400">
                    {error}
                </p>
            )}
        </section>
    );
}