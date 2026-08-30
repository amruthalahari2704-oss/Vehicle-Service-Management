import React from 'react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { MessageSquare, Mail, Bell, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NotificationToastContainer: React.FC = () => {
  const { recentNotifications, dismissToast } = useServiceCase();

  if (recentNotifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {recentNotifications.map((notif) => {
          const isSms = notif.channel === 'SMS';
          const isEmail = notif.channel === 'Email';

          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-slate-900 text-white rounded-xl p-3.5 shadow-xl border border-slate-700 flex items-start space-x-3 text-xs"
            >
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  isSms
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : isEmail
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                }`}
              >
                {isSms ? (
                  <MessageSquare className="w-4 h-4" />
                ) : isEmail ? (
                  <Mail className="w-4 h-4" />
                ) : (
                  <Bell className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Automated {notif.channel} Sent
                  </span>
                  <button
                    onClick={() => dismissToast(notif.id)}
                    className="text-slate-400 hover:text-white p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h4 className="font-semibold text-slate-100 mt-0.5 truncate">{notif.subject}</h4>
                <p className="text-slate-300 mt-1 leading-relaxed text-[11px] line-clamp-3 bg-slate-800/80 p-1.5 rounded border border-slate-700/50">
                  {notif.message}
                </p>
                <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                  <span>To: {notif.recipient.split('/')[0]}</span>
                  <span>Just now</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
