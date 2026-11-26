import { useState } from 'react'

export default function LoadingImage({ className, src, alt, ...imageProps }) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={`${className} loading-image`} data-status={status}>
      {status === 'loading' && <span className="skeleton image-skeleton" aria-hidden="true" />}
      {status === 'error' && <span className="image-fallback" aria-hidden="true">{alt}</span>}
      <img
        {...imageProps}
        src={src}
        alt={alt}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </div>
  )
}
