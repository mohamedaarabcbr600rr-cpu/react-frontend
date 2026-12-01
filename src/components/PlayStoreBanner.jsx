import React from 'react';
import { useTranslation } from 'react-i18next';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.studmo.app';

const IconPlay = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#00d2ff" d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2z" />
    <path fill="#ffce00" d="M16.1 15.4l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.5 0 2.1l-3.7 2.1z" />
    <path fill="#f43f5e" d="M16.2 15.3L13 12.2 3.6 21.6c.4.4.9.4 1.6.1l11-6.4" />
    <path fill="#22c55e" d="M16.2 9L5.2 2.7c-.7-.4-1.2-.3-1.6.1L13 12.2z" />
  </svg>
);

const PlayStoreBanner = () => {
  const { t } = useTranslation();

  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        background: '#111827',
        color: '#ffffff',
        textDecoration: 'none',
        fontWeight: 600,
        fontSize: '14px',
        padding: '12px 16px',
        borderRadius: '10px',
      }}
    >
      <IconPlay />
      {t('home.playStore.button', { defaultValue: 'Télécharger sur Google Play' })}
    </a>
  );
};

export default PlayStoreBanner;