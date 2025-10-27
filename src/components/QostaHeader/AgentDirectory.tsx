'use client';

import { ActionIcon, Button } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { 
  Briefcase, 
  CreditCard, 
  GraduationCap, 
  MapPin, 
  Plane, 
  Smartphone, 
  Star,
  Users,
  Wheat
} from 'lucide-react';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

interface AgentDirectoryProps {
  onClose: () => void;
}

const NIGERIAN_AGENTS = [
  {
    id: 'visa-help',
    name: 'Visa Help',
    icon: '🛂',
    lucideIcon: MapPin,
    description: 'Requirements, documents, appointment tips',
    popular: true,
  },
  {
    id: 'exams',
    name: 'Exams',
    icon: '📚',
    lucideIcon: GraduationCap,
    description: 'WAEC, NECO, GCE, JAMB info & prep',
    popular: true,
  },
  {
    id: 'jobs',
    name: 'Jobs',
    icon: '💼',
    lucideIcon: Briefcase,
    description: 'CV polish, interview prep, job search',
    popular: true,
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: '✈️',
    lucideIcon: Plane,
    description: 'Flight search, baggage rules, itinerary',
    popular: false,
  },
  {
    id: 'payments',
    name: 'Payments',
    icon: '💳',
    lucideIcon: CreditCard,
    description: 'Paystack, Flutterwave, payment links',
    popular: true,
  },
  {
    id: 'utilities',
    name: 'Utilities',
    icon: '📱',
    lucideIcon: Smartphone,
    description: 'Airtime, data top-up, bill payments',
    popular: false,
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    icon: '🌾',
    lucideIcon: Wheat,
    description: 'Market prices, farm inputs, yield tips',
    popular: false,
  },
  {
    id: 'social-ids',
    name: 'Social & IDs',
    icon: '🆔',
    lucideIcon: Users,
    description: 'NIN, passport renewal, form filling',
    popular: false,
  },
];

const AgentDirectory = memo<AgentDirectoryProps>(({ onClose }) => {
  const { t } = useTranslation('common');
  const theme = useTheme();
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const handleAgentSelect = (agentId: string, setAsDefault: boolean = false) => {
    // TODO: Implement agent selection logic
    console.log('Selected agent:', agentId, 'Set as default:', setAsDefault);
    onClose();
  };

  const popularAgents = NIGERIAN_AGENTS.filter(agent => agent.popular);
  const otherAgents = NIGERIAN_AGENTS.filter(agent => !agent.popular);

  const renderAgent = (agent: typeof NIGERIAN_AGENTS[0]) => {
    const LucideIcon = agent.lucideIcon;
    
    return (
      <Flexbox
        key={agent.id}
        style={{
          background: theme.colorFillQuaternary,
          borderRadius: 12,
          padding: 16,
          marginBottom: 8,
        }}
      >
        <Flexbox align="center" horizontal gap={12} style={{ marginBottom: 8 }}>
          <span style={{ fontSize: 20 }}>{agent.icon}</span>
          <Flexbox flex={1}>
            <Flexbox align="center" horizontal gap={4}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>
                {agent.name}
              </span>
              {agent.popular && (
                <Star size={12} fill={theme.colorWarning} color={theme.colorWarning} />
              )}
            </Flexbox>
            <span style={{ 
              fontSize: 12, 
              color: theme.colorTextSecondary,
              lineHeight: 1.4,
            }}>
              {agent.description}
            </span>
          </Flexbox>
        </Flexbox>
        
        <Flexbox horizontal gap={8}>
          <Button
            onClick={() => handleAgentSelect(agent.id, false)}
            size="small"
            style={{ flex: 1 }}
            type="default"
          >
            Use Once
          </Button>
          <Button
            onClick={() => handleAgentSelect(agent.id, true)}
            size="small"
            style={{ flex: 1 }}
            type="primary"
          >
            Set as Default
          </Button>
        </Flexbox>
      </Flexbox>
    );
  };

  return (
    <Flexbox style={{ maxHeight: '60vh', overflowY: 'auto', padding: '0 16px' }}>
      {/* Header */}
      <Flexbox style={{ marginBottom: 16 }}>
        <span style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
          Choose Your Agent
        </span>
        <span style={{ fontSize: 12, color: theme.colorTextSecondary }}>
          Specialized helpers for Nigerian tasks
        </span>
      </Flexbox>

      {/* Popular Agents */}
      {popularAgents.length > 0 && (
        <Flexbox style={{ marginBottom: 16 }}>
          <span style={{ 
            fontSize: 13, 
            fontWeight: 500, 
            marginBottom: 8,
            color: theme.colorTextSecondary,
          }}>
            Popular
          </span>
          {popularAgents.map(renderAgent)}
        </Flexbox>
      )}

      {/* Other Agents */}
      {otherAgents.length > 0 && (
        <Flexbox>
          <span style={{ 
            fontSize: 13, 
            fontWeight: 500, 
            marginBottom: 8,
            color: theme.colorTextSecondary,
          }}>
            More Agents
          </span>
          {otherAgents.map(renderAgent)}
        </Flexbox>
      )}
    </Flexbox>
  );
});

AgentDirectory.displayName = 'AgentDirectory';

export default AgentDirectory;