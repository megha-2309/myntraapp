import { useState, useEffect } from 'react';
import { user } from '@/lib/api';

const PromoBanner = () => {
  const [settings, setSettings] = useState({
    promoBannerEnabled: true, // Default to true initially so no layout shift if previously true, but will update quickly
    promoBannerText: 'FLAT',
    promoBannerAmount: '₹400 OFF',
    promoBannerCode: 'MYNTRA400'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await user.getPublicSettings();
        if (res.data) {
          const fetchedSettings = { ...settings };
          res.data.forEach((s: any) => {
            if (s.key in fetchedSettings) {
              // Convert boolean string back to boolean if it got saved as string
              if (s.key === 'promoBannerEnabled') {
                fetchedSettings[s.key] = s.value === true || s.value === 'true';
              } else {
                fetchedSettings[s.key] = s.value;
              }
            }
          });
          setSettings(fetchedSettings);
        }
      } catch (err) {
        console.error("Failed to fetch promo banner settings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  if (!settings.promoBannerEnabled && !loading) return null;

  return (
    <div className={`bg-destructive mx-0 transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
      <div className="flex items-center justify-center py-3 px-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-lg">{settings.promoBannerText}</span>
          <span className="text-white font-bold text-2xl">{settings.promoBannerAmount.split(' ')[0]}</span>
          <span className="text-white font-bold text-lg">{settings.promoBannerAmount.split(' ').slice(1).join(' ')}</span>
        </div>
        <div className="h-8 w-px bg-white/30" />
        <div className="flex flex-col items-center">
          <span className="text-white/80 text-xs">USE CODE:</span>
          <span className="text-white font-bold text-sm tracking-wider">{settings.promoBannerCode}</span>
        </div>
        <span className="text-white/60 text-[10px]">T&C Apply</span>
      </div>
    </div>
  );
};

export default PromoBanner;
