'use client';

import { ActionIcon, Button, Card, Divider } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { 
  ChevronRight,
  CreditCard,
  Download,
  Globe,
  HelpCircle,
  LogOut,
  MessageSquare,
  Settings,
  Shield,
  Star,
  Trash2,
  User,
  UserCircle
} from 'lucide-react';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { ProductLogo } from '@/components/Branding';
import { BRANDING_NAME } from '@/const/branding';
import { useUserStore } from '@/store/user';
import { authSelectors } from '@/store/user/slices/auth/selectors';

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      {
        icon: UserCircle,
        title: 'Profile',
        description: 'Your name and details',
        action: '/me/profile',
        badge: null,
      },
      {
        icon: CreditCard,
        title: 'Plan & Billing',
        description: 'Manage your subscription',
        action: '/me/billing',
        badge: 'Free',
      },
    ],
  },
  {
    title: 'Preferences',
    items: [
      {
        icon: Globe,
        title: 'Language',
        description: 'English, Nigerian Pidgin',
        action: 'language-modal',
        badge: null,
      },
      {
        icon: Settings,
        title: 'App Settings',
        description: 'Notifications and appearance',
        action: '/settings',
        badge: null,
      },
    ],
  },
  {
    title: 'Data & Privacy',
    items: [
      {
        icon: Download,
        title: 'Download Data',
        description: 'Export your conversations',
        action: 'download-data',
        badge: null,
      },
      {
        icon: Trash2,
        title: 'Clear Conversations',
        description: 'Delete all chat history',
        action: 'clear-data',
        badge: null,
      },
      {
        icon: Shield,
        title: 'Privacy Policy',
        description: 'How we protect your data',
        action: '/privacy',
        badge: null,
      },
    ],
  },
  {
    title: 'Support',
    items: [
      {
        icon: HelpCircle,
        title: 'Help Center',
        description: 'FAQs and guides',
        action: '/help',
        badge: null,
      },
      {
        icon: MessageSquare,
        title: 'Contact Support',
        description: 'Get help from our team',
        action: 'contact-support',
        badge: null,
      },
      {
        icon: Star,
        title: 'Rate Qosta',
        description: 'Share your experience',
        action: 'rate-app',
        badge: null,
      },
    ],
  },
];

const QUICK_ACTIONS = [
  {
    title: 'Start New Chat',
    description: 'Begin a fresh conversation',
    icon: MessageSquare,
    action: '/chat',
    color: 'primary',
  },
  {
    title: 'Find Agents',
    description: 'Discover specialized helpers',
    icon: User,
    action: '/discover',
    color: 'default',
  },
];

const MeContent = memo(() => {
  const { t } = useTranslation('common');
  const theme = useTheme();
  const isLogin = useUserStore(authSelectors.isLogin);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const handleItemClick = (action: string) => {
    switch (action) {
      case 'language-modal':
        setShowLanguageModal(true);
        break;
      case 'download-data':
        // TODO: Implement data download
        console.log('Download data');
        break;
      case 'clear-data':
        // TODO: Implement data clearing with confirmation
        console.log('Clear data');
        break;
      case 'contact-support':
        window.location.href = 'mailto:support@qosta.com';
        break;
      case 'rate-app':
        // TODO: Implement app rating
        console.log('Rate app');
        break;
      default:
        if (action.startsWith('/')) {
          window.location.href = action;
        }
    }
  };

  const renderMenuItem = (item: typeof MENU_SECTIONS[0]['items'][0]) => {
    const IconComponent = item.icon;
    
    return (
      <Flexbox
        key={item.title}
        align="center"
        horizontal
        onClick={() => handleItemClick(item.action)}
        style={{
          padding: '16px',
          cursor: 'pointer',
          borderRadius: 8,
          transition: 'background 0.2s',
          ':hover': {
            background: theme.colorFillSecondary,
          },
        }}
      >
        <IconComponent 
          size={20} 
          color={theme.colorTextSecondary}
          style={{ marginRight: 12 }}
        />
        
        <Flexbox flex={1}>
          <Flexbox align="center" horizontal gap={8}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>
              {item.title}
            </span>
            {item.badge && (
              <span style={{
                background: theme.colorFillSecondary,
                color: theme.colorTextSecondary,
                padding: '2px 6px',
                borderRadius: 4,
                fontSize: 11,
                fontWeight: 500,
              }}>
                {item.badge}
              </span>
            )}
          </Flexbox>
          <span style={{ 
            fontSize: 12, 
            color: theme.colorTextSecondary,
            marginTop: 2,
          }}>
            {item.description}
          </span>
        </Flexbox>
        
        <ChevronRight size={16} color={theme.colorTextTertiary} />
      </Flexbox>
    );
  };

  return (
    <Flexbox style={{ padding: '16px', maxWidth: 480, margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <Flexbox align="center" style={{ marginBottom: 24, textAlign: 'center' }}>
        <ProductLogo size={40} type="text" style={{ marginBottom: 12 }} />
        <h1 style={{ 
          fontSize: 24, 
          fontWeight: 700, 
          margin: 0,
          color: theme.colorText,
        }}>
          Your Account
        </h1>
        <p style={{ 
          fontSize: 14, 
          color: theme.colorTextSecondary,
          margin: '4px 0 0 0',
        }}>
          Manage your {BRANDING_NAME} experience
        </p>
      </Flexbox>

      {/* User Status */}
      <Card style={{ marginBottom: 20, padding: 16 }}>
        <Flexbox align="center" horizontal justify="space-between">
          <Flexbox align="center" horizontal gap={12}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 18,
              fontWeight: 600,
            }}>
              {isLogin ? 'U' : '👋'}
            </div>
            <Flexbox>
              <span style={{ fontSize: 16, fontWeight: 600, marginBottom: 2 }}>
                {isLogin ? 'Welcome back!' : 'Welcome to Qosta!'}
              </span>
              <span style={{ fontSize: 12, color: theme.colorTextSecondary }}>
                {isLogin ? 'Free Plan' : 'Get started today'}
              </span>
            </Flexbox>
          </Flexbox>
          
          {!isLogin && (
            <Button
              onClick={() => window.location.href = '/login'}
              size="small"
              type="primary"
            >
              Sign In
            </Button>
          )}
        </Flexbox>
      </Card>

      {/* Quick Actions */}
      <Flexbox style={{ marginBottom: 24 }}>
        <h2 style={{ 
          fontSize: 16, 
          fontWeight: 600, 
          margin: '0 0 12px 0',
          color: theme.colorText,
        }}>
          Quick Actions
        </h2>
        <Flexbox horizontal gap={12}>
          {QUICK_ACTIONS.map(action => {
            const IconComponent = action.icon;
            return (
              <Flexbox
                key={action.title}
                flex={1}
                onClick={() => handleItemClick(action.action)}
                style={{
                  background: theme.colorFillQuaternary,
                  borderRadius: 12,
                  padding: 16,
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.2s',
                  border: `1px solid ${theme.colorBorderSecondary}`,
                  ':hover': {
                    background: theme.colorFillTertiary,
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                <IconComponent 
                  size={24} 
                  color={action.color === 'primary' ? theme.colorPrimary : theme.colorTextSecondary}
                  style={{ marginBottom: 8 }}
                />
                <span style={{ 
                  fontSize: 12, 
                  fontWeight: 600,
                  display: 'block',
                  marginBottom: 2,
                }}>
                  {action.title}
                </span>
                <span style={{ 
                  fontSize: 10, 
                  color: theme.colorTextSecondary,
                  lineHeight: 1.3,
                }}>
                  {action.description}
                </span>
              </Flexbox>
            );
          })}
        </Flexbox>
      </Flexbox>

      {/* Menu Sections */}
      {MENU_SECTIONS.map((section, sectionIndex) => (
        <Flexbox key={section.title} style={{ marginBottom: 20 }}>
          <h3 style={{ 
            fontSize: 14, 
            fontWeight: 600, 
            margin: '0 0 8px 0',
            color: theme.colorTextSecondary,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
            {section.title}
          </h3>
          <Card style={{ padding: 0 }}>
            {section.items.map((item, itemIndex) => (
              <div key={item.title}>
                {renderMenuItem(item)}
                {itemIndex < section.items.length - 1 && (
                  <Divider style={{ margin: 0 }} />
                )}
              </div>
            ))}
          </Card>
        </Flexbox>
      ))}

      {/* Sign Out */}
      {isLogin && (
        <Card style={{ marginTop: 20 }}>
          <Flexbox
            align="center"
            horizontal
            onClick={() => {
              // TODO: Implement sign out
              console.log('Sign out');
            }}
            style={{
              padding: '16px',
              cursor: 'pointer',
              borderRadius: 8,
              transition: 'background 0.2s',
              ':hover': {
                background: theme.colorFillSecondary,
              },
            }}
          >
            <LogOut 
              size={20} 
              color={theme.colorError}
              style={{ marginRight: 12 }}
            />
            <span style={{ 
              fontSize: 14, 
              fontWeight: 500,
              color: theme.colorError,
            }}>
              Sign Out
            </span>
          </Flexbox>
        </Card>
      )}

      {/* Footer */}
      <Flexbox align="center" style={{ 
        marginTop: 40, 
        paddingBottom: 100, // Space for bottom nav
        textAlign: 'center' 
      }}>
        <span style={{ 
          fontSize: 12, 
          color: theme.colorTextTertiary,
          marginBottom: 8,
        }}>
          Made with ❤️ for Nigeria and Africa
        </span>
        <span style={{ 
          fontSize: 11, 
          color: theme.colorTextQuaternary,
        }}>
          © 2024 Qosta. All rights reserved.
        </span>
      </Flexbox>
    </Flexbox>
  );
});

MeContent.displayName = 'MeContent';

export default MeContent;