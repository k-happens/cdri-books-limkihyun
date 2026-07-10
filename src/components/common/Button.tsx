import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  fullWidth?: boolean
}

const variantClass: Record<Variant, string> = {
  // 구매하기: 파란 배경
  primary: 'bg-primary text-white hover:brightness-95',
  // 상세보기: 연회색 배경 + Text/Secondary 글자
  secondary: 'bg-lightgray text-ink-muted hover:brightness-95',
  // 상세검색: 흰 배경 + Text/Subtitle 보더·글자
  outline:
    'border border-ink-subtle bg-white text-ink-subtle hover:bg-lightgray',
}

/** 재사용 버튼. variant로 구매하기/상세보기/상세검색 스타일을 구분한다. */
function Button({
  variant = 'primary',
  fullWidth = false,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'text-body2 inline-flex items-center justify-center gap-1 rounded-lg px-4 py-2 font-medium transition',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantClass[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
}

export default Button
