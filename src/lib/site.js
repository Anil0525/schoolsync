import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

let cache = null

// The published school website content (null when the admin has not published it yet)
export function usePublicSite() {
  const [state, setState] = useState(cache ? { site: cache.site, loading: false, error: '' } : { site: null, loading: true, error: '' })
  useEffect(() => {
    if (cache) return
    let live = true
    supabase.rpc('ss_public_site').then(({ data, error }) => {
      if (!live) return
      if (error) {
        const missing = /does not exist|schema cache|Could not find/.test(error.message)
        setState({ site: null, loading: false, error: missing ? 'The website is not set up yet. Run 027_public_site.sql in Supabase.' : error.message })
      } else {
        cache = { site: data || null }
        setState({ site: data || null, loading: false, error: '' })
      }
    })
    return () => { live = false }
  }, [])
  return state
}

export const lines = (text) => (text || '').split('\n').map((l) => l.trim()).filter(Boolean)

export async function submitEnquiry(f) {
  const { error } = await supabase.rpc('ss_submit_enquiry', {
    p_child: f.child, p_class: f.cls, p_parent: f.parent, p_phone: f.phone, p_email: f.email || '', p_message: f.message || '',
  })
  return error ? error.message : ''
}

export const photoUrl = (path) => supabase.storage.from('ss-site').getPublicUrl(path).data.publicUrl

// Phone photos are often 5 MB or more: shrink to at most 1600 px wide JPEG before uploading (the bucket limit is 3 MB)
export async function resizeImage(file, maxWidth = 1600, quality = 0.85) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, maxWidth / bmp.width)
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  bmp.close?.()
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Could not read the image'))), 'image/jpeg', quality))
}
