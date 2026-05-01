import React from 'react';
import clsx from 'clsx';

export function Button({ className, variant, children, ...props }) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-semibold transition duration-200 disabled:opacity-50',
        variant === 'outline' ? 'border' : '',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
