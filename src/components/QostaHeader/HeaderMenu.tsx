'use client';

import { ActionIcon, Divider, Menu } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { Download, Globe, Settings, Trash2, User } from 'lucide-react';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { useUserStore } from '@/store/user';
import { authSelectors } from '@/store/user/slices/auth/selectors';

import AgentDirectory from './AgentDirectory';

interface HeaderMenuProps {
  onClose: () => void;
}

const HeaderMenu = memo<HeaderMenuProps>(({ onClose }) => {
  const { t } = useTranslation('common');
  const theme = useTheme();
  const isLogin = useUserStore(authSelectors.isLogin);

  const menuItems = [
    {
      icon: User,
      key: 'agents',
      label: 'Choose Agent',
      onClick: () => {
        // This will be handled by AgentDirectory component
      },
    },
    {
      icon: Settings,
      key: 'settings',
      label: 'Settings',
      onClick: () => {
        window.location.href = '/settings';
        onClose();
      },
    },
    {
      type: 'divider',
    },
    {
      icon: Globe,
      key: 'language',
      label: 'Language',
      onClick: () => {
        // TODO: Implement language switcher
        onClose();
      },
    },
    {
      icon: Download,
      key: 'download',
      label: 'Download Data',
      onClick: () => {
        // TODO: Implement data download
        onClose();
      },
    },
    {
      icon: Trash2,
      key: 'clear',
      label: 'Clear Conversation',
      onClick: () => {
        // TODO: Implement conversation clearing
        onClose();
      },
    },
  ];

  return (
    <Flexbox style={{ padding: '16px 0' }}>
      {/* Agent Directory */}
      <AgentDirectory onClose={onClose} />
      
      <Divider style={{ margin: '16px 0' }} />

      {/* Menu Items */}
      <Flexbox gap={4} style={{ padding: '0 16px' }}>
        {menuItems.map((item, index) => {
          if (item.type === 'divider') {
            return <Divider key={index} style={{ margin: '8px 0' }} />;
          }

          const Icon = item.icon;
          return (
            <Flexbox
              key={item.key}
              align="center"
              horizontal
              onClick={item.onClick}
              style={{
                borderRadius: 8,
                cursor: 'pointer',
                gap: 12,
                padding: '12px',
                transition: 'background-color 0.2s',
                ':hover': {
                  background: theme.colorFillSecondary,
                },
              }}
            >
              <Icon size={18} />
              <span style={{ fontSize: 14, fontWeight: 500 }}>
                {item.label}
              </span>
            </Flexbox>
          );
        })}
      </Flexbox>

      {!isLogin && (
        <>
          <Divider style={{ margin: '16px 0' }} />
          <Flexbox style={{ padding: '0 16px' }}>
            <Flexbox
              align="center"
              horizontal
              onClick={() => {
                window.location.href = '/login';
                onClose();
              }}
              style={{
                background: theme.colorPrimary,
                borderRadius: 8,
                color: theme.colorWhite,
                cursor: 'pointer',
                gap: 8,
                justifyContent: 'center',
                padding: '12px',
                transition: 'opacity 0.2s',
                ':hover': {
                  opacity: 0.8,
                },
              }}
            >
              <User size={18} />
              <span style={{ fontSize: 14, fontWeight: 600 }}>
                Sign In
              </span>
            </Flexbox>
          </Flexbox>
        </>
      )}
    </Flexbox>
  );
});

HeaderMenu.displayName = 'HeaderMenu';

export default HeaderMenu;