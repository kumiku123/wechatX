import { useState } from 'react'

const scenes = [
  { id: 'work',   label: '工作',  color: '#5B8AF0', icon: '💼' },
  { id: 'family', label: '家庭',  color: '#F0A05B', icon: '🏠' },
  { id: 'study',  label: '学习',  color: '#5BF0A0', icon: '📚' },
]

export default function App() {
  const [activeScene, setActiveScene] = useState('work')

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%' }}>

      {/* 左侧边栏 */}
      <div style={{
        width: '220px',
        background: '#111',
        borderRight: '1px solid #2a2a2a',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '48px', // Mac 标题栏留空
      }}>
        <div style={{ padding: '0 16px 24px', fontSize: '11px', color: '#666', letterSpacing: '0.1em' }}>
          WECHATX
        </div>

        {/* 场景切换 */}
        <div style={{ padding: '0 8px' }}>
          <div style={{ fontSize: '11px', color: '#555', padding: '0 8px 8px' }}>场景</div>
          {scenes.map(scene => (
            <div
              key={scene.id}
              onClick={() => setActiveScene(scene.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                background: activeScene === scene.id ? '#222' : 'transparent',
                borderLeft: activeScene === scene.id ? `3px solid ${scene.color}` : '3px solid transparent',
                marginBottom: '2px',
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: '16px' }}>{scene.icon}</span>
              <span style={{ fontSize: '14px', color: activeScene === scene.id ? '#fff' : '#888' }}>
                {scene.label}
              </span>
            </div>
          ))}
        </div>

        {/* 底部占位 */}
        <div style={{ flex: 1 }} />
        <div style={{ padding: '16px', fontSize: '12px', color: '#444' }}>
          数据存储于本地
        </div>
      </div>

      {/* 主内容区 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* 顶部栏 */}
        <div style={{
          height: '56px',
          borderBottom: '1px solid #2a2a2a',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          paddingTop: '28px', // Mac 标题栏
          gap: '12px',
        }}>
          <span style={{ fontSize: '18px' }}>
            {scenes.find(s => s.id === activeScene)?.icon}
          </span>
          <span style={{ fontSize: '16px', fontWeight: 500 }}>
            {scenes.find(s => s.id === activeScene)?.label}模式
          </span>
          <div style={{
            marginLeft: 'auto',
            fontSize: '12px',
            color: '#5BF0A0',
            background: '#0d2b1e',
            padding: '4px 10px',
            borderRadius: '12px',
          }}>
            ● 运行中
          </div>
        </div>

        {/* 内容占位 */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '12px',
          color: '#444',
        }}>
          <div style={{ fontSize: '48px' }}>
            {scenes.find(s => s.id === activeScene)?.icon}
          </div>
          <div style={{ fontSize: '16px' }}>
            {scenes.find(s => s.id === activeScene)?.label}场景
          </div>
          <div style={{ fontSize: '13px', color: '#333' }}>
            消息列表将在接入微信数据后显示
          </div>
        </div>

      </div>
    </div>
  )
}