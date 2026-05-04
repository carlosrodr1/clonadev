import { renderToString } from 'react-dom/server'
import BlogPost from './BlogPost.jsx'

export function render() {
  return renderToString(<BlogPost />)
}
