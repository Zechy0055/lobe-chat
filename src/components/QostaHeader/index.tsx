'use client';

import { ActionIcon, Modal } from '@lobehub/ui';
import { useTheme } from 'antd-style';
import { Menu, X } from 'lucide-react';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { ProductLogo } from '@/components/Branding';
import { MOBILE_HEADER_HEIGHT } from '@/const/layoutTokens';

import HeaderMenu from './HeaderMenu';

const QostaHeader = memo(() => {
  const { t } = useTranslation('common');
  const theme = useTheme();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <Flexbox
        align="center"
        horizontal
        justify="space-between"
        style={{
          background: theme.colorBgContainer,
          borderBottom: `1px solid ${theme.colorBorderSecondary}`,
          height: MOBILE_HEADER_HEIGHT,
          padding: '0 16px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <ProductLogo size={28} type="text" />

        {/* Menu Button */}
        <ActionIcon
          icon={Menu}
          onClick={() => setShowMenu(true)}
          size={{ blockSize: 32, size: 18 }}
          title={t('menu')}
        />
      </Flexbox>

      {/* Menu Modal */}
      <Modal
        closeIcon={<X size={20} />}
        footer={null}
        onCancel={() => setShowMenu(false)}
        open={showMenu}
        placement="right"
        styles={{
          body: { padding: 0 },
          content: { padding: 0 },
          header: { padding: '16px 16px 0' },
        }}
        title={null}
        width={280}
      >
        <HeaderMenu onClose={() => setShowMenu(false)} />
      </Modal>
    </>
  );
});

QostaHeader.displayName = 'QostaHeader';

export default QostaHeader;