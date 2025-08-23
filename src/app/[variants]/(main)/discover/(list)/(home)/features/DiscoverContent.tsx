'use client';

import { ActionIcon, Button, Input } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { 
  Briefcase, 
  CreditCard, 
  GraduationCap, 
  MapPin, 
  Plane, 
  Search,
  Smartphone, 
  Star,
  TrendingUp,
  Users,
  Wheat
} from 'lucide-react';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

const FEATURED_AGENTS = [
  {
    id: 'visa-help',
    name: 'Visa Help',
    icon: '🛂',
    lucideIcon: MapPin,
    description: 'Get help with visa requirements, documents, and appointment tips',
    category: 'Travel',
    popular: true,
    trending: true,
  },
  {
    id: 'exams',
    name: 'Exams Assistant',
    icon: '📚',
    lucideIcon: GraduationCap,
    description: 'WAEC, NECO, GCE, JAMB preparation and registration guidance',
    category: 'Education',
    popular: true,
    trending: false,
  },
  {
    id: 'jobs',
    name: 'Jobs Helper',
    icon: '💼',
    lucideIcon: Briefcase,
    description: 'CV optimization, interview prep, and job search strategies',
    category: 'Career',
    popular: true,
    trending: true,
  },
  {
    id: 'payments',
    name: 'Payments Guide',
    icon: '💳',
    lucideIcon: CreditCard,
    description: 'Paystack, Flutterwave setup and payment link creation',
    category: 'Finance',
    popular: true,
    trending: false,
  },
];

const ALL_AGENTS = [
  ...FEATURED_AGENTS,
  {
    id: 'travel',
    name: 'Travel Planner',
    icon: '✈️',
    lucideIcon: Plane,
    description: 'Flight bookings, baggage rules, and itinerary planning',
    category: 'Travel',
    popular: false,
    trending: false,
  },
  {
    id: 'utilities',
    name: 'Utilities Helper',
    icon: '📱',
    lucideIcon: Smartphone,
    description: 'Airtime, data top-up, and bill payment guidance',
    category: 'Utilities',
    popular: false,
    trending: false,
  },
  {
    id: 'agriculture',
    name: 'Agriculture Guide',
    icon: '🌾',
    lucideIcon: Wheat,
    description: 'Market prices, farm inputs, and agricultural tips',
    category: 'Agriculture',
    popular: false,
    trending: false,
  },
  {
    id: 'social-ids',
    name: 'IDs & Documents',
    icon: '🆔',
    lucideIcon: Users,
    description: 'NIN, passport renewal, and document assistance',
    category: 'Government',
    popular: false,
    trending: false,
  },
];

const HELP_TOPICS = [
  { title: 'How to check JAMB results', category: 'Exams', popular: true },
  { title: 'NIN registration steps', category: 'IDs', popular: true },
  { title: 'Paystack payment setup', category: 'Payments', popular: false },
  { title: 'UK visa requirements', category: 'Travel', popular: true },
  { title: 'Job interview tips for Nigeria', category: 'Jobs', popular: false },
  { title: 'MTN data bundle codes', category: 'Utilities', popular: false },
];

const DiscoverContent = memo(() => {
  const { t } = useTranslation('common');
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Travel', 'Education', 'Career', 'Finance', 'Utilities', 'Agriculture', 'Government'];

  const filteredAgents = ALL_AGENTS.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAgentSelect = (agentId: string) => {
    // TODO: Navigate to chat with selected agent
    console.log('Selected agent:', agentId);
  };

  const renderAgent = (agent: typeof ALL_AGENTS[0], featured = false) => {
    const LucideIcon = agent.lucideIcon;
    
    return (
      <Flexbox
        key={agent.id}
        onClick={() => handleAgentSelect(agent.id)}
        style={{
          background: theme.colorFillQuaternary,
          borderRadius: featured ? 16 : 12,
          padding: featured ? 20 : 16,
          marginBottom: 12,
          cursor: 'pointer',
          border: `1px solid ${theme.colorBorderSecondary}`,
          transition: 'all 0.2s ease',
          position: 'relative',
          ':hover': {
            background: theme.colorFillTertiary,
            transform: 'translateY(-1px)',
            boxShadow: `0 4px 12px ${theme.colorFill}`,
          },
        }}
      >
        {/* Trending Badge */}
        {agent.trending && (
          <div style={{
            position: 'absolute',
            top: 8,
            right: 8,
            background: theme.colorSuccess,
            color: theme.colorWhite,
            borderRadius: 4,
            padding: '2px 6px',
            fontSize: 10,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}>
            <TrendingUp size={10} />
            Trending
          </div>
        )}

        <Flexbox align="center" horizontal gap={featured ? 16 : 12} style={{ marginBottom: 12 }}>
          <span style={{ fontSize: featured ? 24 : 20 }}>{agent.icon}</span>
          <Flexbox flex={1}>
            <Flexbox align="center" horizontal gap={6}>
              <span style={{ 
                fontSize: featured ? 16 : 14, 
                fontWeight: 600,
                color: theme.colorText,
              }}>
                {agent.name}
              </span>
              {agent.popular && (
                <Star size={12} fill={theme.colorWarning} color={theme.colorWarning} />
              )}
            </Flexbox>
            <span style={{ 
              fontSize: featured ? 13 : 12, 
              color: theme.colorTextSecondary,
              lineHeight: 1.4,
            }}>
              {agent.description}
            </span>
          </Flexbox>
        </Flexbox>
        
        <Flexbox horizontal gap={8} align="center">
          <span style={{
            background: theme.colorFillSecondary,
            color: theme.colorTextSecondary,
            borderRadius: 4,
            padding: '2px 8px',
            fontSize: 11,
            fontWeight: 500,
          }}>
            {agent.category}
          </span>
          <Button
            size="small"
            style={{ marginLeft: 'auto' }}
            type="primary"
          >
            Try Now
          </Button>
        </Flexbox>
      </Flexbox>
    );
  };

  return (
    <Flexbox style={{ padding: '16px', maxWidth: 480, margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <Flexbox style={{ marginBottom: 24 }}>
        <h1 style={{ 
          fontSize: 24, 
          fontWeight: 700, 
          margin: 0,
          marginBottom: 8,
          color: theme.colorText,
        }}>
          Discover Agents
        </h1>
        <p style={{ 
          fontSize: 14, 
          color: theme.colorTextSecondary,
          margin: 0,
          lineHeight: 1.5,
        }}>
          Find specialized helpers for Nigerian tasks and get things done quickly
        </p>
      </Flexbox>

      {/* Search */}
      <Input
        placeholder="Search agents..."
        prefix={<Search size={16} />}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      {/* Categories */}
      <Flexbox horizontal style={{ marginBottom: 20, overflowX: 'auto', gap: 8 }}>
        {categories.map(category => (
          <Button
            key={category}
            onClick={() => setSelectedCategory(category)}
            size="small"
            type={selectedCategory === category ? 'primary' : 'default'}
            style={{ 
              flexShrink: 0,
              textTransform: 'capitalize',
            }}
          >
            {category}
          </Button>
        ))}
      </Flexbox>

      {/* Featured Agents */}
      {!searchQuery && selectedCategory === 'all' && (
        <Flexbox style={{ marginBottom: 24 }}>
          <h2 style={{ 
            fontSize: 18, 
            fontWeight: 600, 
            margin: 0, 
            marginBottom: 16,
            color: theme.colorText,
          }}>
            🔥 Popular Right Now
          </h2>
          {FEATURED_AGENTS.slice(0, 2).map(agent => renderAgent(agent, true))}
        </Flexbox>
      )}

      {/* All Agents */}
      <Flexbox style={{ marginBottom: 24 }}>
        <h2 style={{ 
          fontSize: 18, 
          fontWeight: 600, 
          margin: 0, 
          marginBottom: 16,
          color: theme.colorText,
        }}>
          {searchQuery || selectedCategory !== 'all' ? 'Results' : '🤖 All Agents'}
        </h2>
        {filteredAgents.map(agent => renderAgent(agent))}
        
        {filteredAgents.length === 0 && (
          <Flexbox align="center" style={{ padding: 40, textAlign: 'center' }}>
            <span style={{ fontSize: 32, marginBottom: 8 }}>🔍</span>
            <p style={{ color: theme.colorTextSecondary, margin: 0 }}>
              No agents found. Try a different search or category.
            </p>
          </Flexbox>
        )}
      </Flexbox>

      {/* Quick Help */}
      {!searchQuery && selectedCategory === 'all' && (
        <Flexbox>
          <h2 style={{ 
            fontSize: 18, 
            fontWeight: 600, 
            margin: 0, 
            marginBottom: 16,
            color: theme.colorText,
          }}>
            💡 Quick Help
          </h2>
          {HELP_TOPICS.map((topic, index) => (
            <Flexbox
              key={index}
              align="center"
              horizontal
              justify="space-between"
              onClick={() => {
                // TODO: Start chat with this topic
                console.log('Quick help:', topic.title);
              }}
              style={{
                background: theme.colorFillQuaternary,
                borderRadius: 8,
                padding: '12px 16px',
                marginBottom: 8,
                cursor: 'pointer',
                transition: 'background 0.2s',
                ':hover': {
                  background: theme.colorFillTertiary,
                },
              }}
            >
              <Flexbox>
                <span style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>
                  {topic.title}
                </span>
                <span style={{ 
                  fontSize: 12, 
                  color: theme.colorTextSecondary,
                }}>
                  {topic.category}
                </span>
              </Flexbox>
              {topic.popular && (
                <Star size={14} fill={theme.colorWarning} color={theme.colorWarning} />
              )}
            </Flexbox>
          ))}
        </Flexbox>
      )}
    </Flexbox>
  );
});

DiscoverContent.displayName = 'DiscoverContent';

export default DiscoverContent;