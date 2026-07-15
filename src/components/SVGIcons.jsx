import React from 'react'

export const SVGIcon = ({ name, size = 24, className = "" }) => {
  const icons = {
    // Skills & Tech
    html: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.625h11.203l.215-2.5H5.522l.66 7.625h10.05l-.352 3.843-3.88 1.062-3.88-1.063-.246-2.812H5.43l.477 5.469 6.093 1.688 6.093-1.688.814-9.125H8.531z"/>
      </svg>
    ),
    css: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm5.19 12.25l.244 2.812 5.066 1.375 5.066-1.375.328-3.687H6.934l-.22-2.5h11.238l.215-2.5H5.56l.66 7.625h11.082l-.465 5.188-4.837 1.312-4.837-1.313-.309-3.437H6.69z"/>
      </svg>
    ),
    javascript: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22.034 18.532c-.047-1.259-.751-2.268-2.625-2.842-.807-.3-1.484-.508-1.484-1.014 0-.315.233-.525.968-.525.641 0 1.11.176 1.47.683.027-.018 1.484-.912 1.484-.912-.447-.693-1.185-1.216-2.514-1.216-2.062 0-3.364 1.181-3.364 2.852 0 1.963 1.5 2.517 2.76 3.029 1.014.414 1.396.711 1.396 1.256 0 .596-.575.94-1.332.94-1.077 0-1.745-.459-2.195-1.253-.028.018-1.503.887-1.503.887.674 1.418 1.83 2.029 3.655 2.029 2.447 0 3.759-1.29 3.759-3.033zm-11.224.012c-.09-.696-.615-1.155-1.247-1.155-.747 0-1.28.519-1.28 1.23 0 .735.48 1.23 1.246 1.23.655 0 1.093-.342 1.258-.941.013.009 1.439.836 1.439.836-.33.791-.989 1.439-2.714 1.439-2.28 0-3.658-1.455-3.658-3.585 0-2.127 1.438-3.6 3.6-3.6 1.95 0 3.013 1.15 3.3 2.368 0 0-1.428.803-1.428.813z"/>
      </svg>
    ),
    react: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 10.22c0 4.96-5.37 9-12 9s-12-4.04-12-9 5.37-9 12-9 12 4.04 12 9zm-12-6.53c-5.26 0-9.6 2.94-9.6 6.53s4.34 6.53 9.6 6.53 9.6-2.94 9.6-6.53-4.34-6.53-9.6-6.53zm0 2.21c1.22 0 2.21.99 2.21 2.21s-.99 2.21-2.21 2.21-2.21-.99-2.21-2.21.99-2.21 2.21-2.21z" opacity=".2"/>
        <path d="M12 22.75c-6.26 0-11.58-4.02-11.96-9.1a.75.75 0 0 1 .68-.8c.41-.03.77.27.8.68.32 4.29 4.8 7.72 10.48 7.72 5.68 0 10.16-3.43 10.48-7.72a.75.75 0 0 1 .8-.68c.41.03.68.39.68.8-.38 5.08-5.7 9.1-11.96 9.1zm11.28-13c-.03-.41-.39-.68-.8-.68-.41.03-.68.39-.68.8.32 4.29-4.16 7.72-9.8 7.72S2.2 14.16 1.88 9.87a.75.75 0 0 0-.8-.68c-.41.03-.68.39-.68.8C.78 15.07 6.1 19.1 12.36 19.1s11.58-4.02 11.96-9.1c0-.08-.02-.17-.04-.25zM12 9.75c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25-1.01-2.25-2.25-2.25z"/>
        <path d="M12 1.25C5.74 1.25.42 5.27.04 10.35a.75.75 0 0 0 .68.8c.41.03.77-.27.8-.68C1.84 6.18 6.32 2.75 12 2.75s10.16 3.43 10.48 7.72c.03.41.39.68.8.68a.75.75 0 0 0 .68-.8C23.58 5.27 18.26 1.25 12 1.25z"/>
      </svg>
    ),
    node: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L2.14 5.69v12.62L12 24l9.86-5.69V5.69L12 0zm7.86 16.94l-7.86 4.54-7.86-4.54V7.06l7.86-4.54 7.86 4.54v9.88zM12 6.44l5.22 3.01V14.5L12 17.56l-5.22-3.05v-5.1L12 6.44z"/>
      </svg>
    ),
    express: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <text x="50%" y="60%" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle" dominantBaseline="middle">ex</text>
        <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    mongodb: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .024c-.11 0-.22.01-.33.02C8.79.414 4.8 3.514 4.8 9.534c0 3.32 1.22 6.46 3.65 9.06v3.136c0 .54.21 1.05.58 1.42s.88.58 1.42.58h3.1c.54 0 1.05-.21 1.42-.58.37-.37.58-.88.58-1.42v-3.136c2.43-2.6 3.65-5.74 3.65-9.06 0-6.02-3.99-9.12-6.87-9.49a3.83 3.83 0 0 0-.33-.02zm0 1.946c2.44.3 5.07 2.68 5.07 7.564 0 2.76-.98 5.34-2.92 7.51a.99.99 0 0 0-.25.66v3.02a.22.22 0 0 1-.22.22h-3.1a.22.22 0 0 1-.22-.22v-3.02a.99.99 0 0 0-.25-.66c-1.94-2.17-2.92-4.75-2.92-7.51 0-4.884 2.63-7.264 5.07-7.564v-.004zm0 2.224v12.35c.07-.08.13-.17.18-.27 1.48-2.6 1.83-5.26.96-7.85-.36-1.07-1.14-2.93-1.14-4.23z"/>
      </svg>
    ),
    git: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.546 10.93L13.067.452a1.436 1.436 0 0 0-2.032 0l-1.96 1.96 2.766 2.766a3.022 3.022 0 0 1 3.255 3.255l2.766 2.766a3.022 3.022 0 0 1 3.255 3.255l3.19-3.19a1.432 1.432 0 0 0 0-2.032zM10.93 23.546a1.43 1.43 0 0 0 2.032 0l8.138-8.138a3.076 3.076 0 0 1-3.666-.546l-2.92-2.92a3.072 3.072 0 0 1-.78-2.678l-2.74-2.74a3.074 3.074 0 0 1-3.268.04l-2.76 2.76a3.076 3.076 0 0 1 .04 3.268l2.92 2.92a3.072 3.072 0 0 1 .78 2.678l3.19 3.19a1.432 1.432 0 0 0 0-2.032h-.006z"/>
      </svg>
    ),
    postman: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.41c1.55 0 2.8 1.25 2.8 2.8s-1.25 2.8-2.8 2.8-2.8-1.25-2.8-2.8 1.25-2.8 2.8-2.8zm2.66 12.39H9.34c-.72 0-1.3-.58-1.3-1.3v-2.64c0-.72.58-1.3 1.3-1.3h5.32c.72 0 1.3.58 1.3 1.3v2.64c0 .72-.58 1.3-1.3 1.3z"/>
      </svg>
    ),
    vscode: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.909 6.282L18.497.356a.715.715 0 0 0-1.026.035L9.673 8.358l-5.69-4.32a.715.715 0 0 0-.964.075L.175 7.21a.715.715 0 0 0-.012.98l4.49 4.398-4.49 4.398a.715.715 0 0 0 .012.98l2.844 3.097a.715.715 0 0 0 .964.075l5.69-4.32 7.798 7.967a.715.715 0 0 0 1.026.035l5.412-5.926a.715.715 0 0 0 .092-.931L18.57 12l5.43-5.078c.28-.261.322-.693.091-.931l-.182-.209zM18 12l-5 4.5V7.5L18 12z"/>
      </svg>
    ),
    vercel: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 22.525H0L12 1.475l12 21.05z"/>
      </svg>
    ),
    netlify: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.167 11.233L12.45 2.15a.917.917 0 0 0-1.467 0L4.267 11.233a.917.917 0 0 0 .733 1.467h2.75v6.417c0 .504.413.917.917.917h6.417a.917.917 0 0 0 .917-.917V12.7h2.75a.917.917 0 0 0 .733-1.467z"/>
      </svg>
    ),
    render: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L2.4 5.5v13L12 24l9.6-5.5v-13L12 0zm7.2 16.8L12 21l-7.2-4.2V8.4L12 4.2l7.2 4.2v8.4zM12 6.6L7.2 9.4v5.2l4.8 2.8 4.8-2.8V9.4L12 6.6z"/>
      </svg>
    ),
    jwt: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <text x="50%" y="60%" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle" dominantBaseline="middle">JWT</text>
        <rect x="1" y="4" width="22" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),

    // UI & Controls
    phone: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    email: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    location: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    sun: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>
    ),
    moon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
    ),
    download: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    ),
    externalLink: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" y1="14" x2="21" y2="3"/>
      </svg>
    ),
    github: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    certification: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M12 8v4"/>
        <path d="M12 16h.01"/>
      </svg>
    ),
    education: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
      </svg>
    ),
    work: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    project: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    arrowUp: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"/>
        <polyline points="5 12 12 5 19 12"/>
      </svg>
    ),
    user: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  }

  return (
    <span 
      className={`svg-icon-wrapper ${className}`} 
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        width: `${size}px`, 
        height: `${size}px`,
        lineHeight: 1
      }}
    >
      {icons[name] || (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
        </svg>
      )}
    </span>
  )
}
