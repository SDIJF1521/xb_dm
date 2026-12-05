import { plugin, writeManifest } from '@xb-svcb/plugin-sdk'

const app = plugin('com.xbsvcb.xb_dm', 'xb_dm', '1.0.0')
  .hybrid('plugin.py', { requirements: 'requirements.txt' })
  .frontendEntry('dist/frontend/index.html')
  .description('使用妖狐影视 API 搜索动漫、读取剧集并在独立前端页面中播放。')
  .author('XB 动漫插件')
  .permission('network')
  .page('home', '动漫观看', {
    description: '搜索动漫，选择资源站和结果序号后读取播放链接。',
    fields: [],
    actions: ['search_anime', 'load_detail'],
  })
  .pythonAction('search_anime', '搜索动漫', 'search_anime')
  .pythonAction('load_detail', '读取剧集', 'load_detail')
  .pythonAction('health_check', 'Python 自检', 'health_check')

await writeManifest(app, '.')
