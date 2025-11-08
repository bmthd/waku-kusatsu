import { Button, type ButtonProps } from '@yamada-ui/react/components/button'
import {
  Link as YamadaLink,
  type LinkProps as YamadaLinkProps,
} from '@yamada-ui/react/components/link'
import type { ComponentProps } from 'react'
import { Link as WakuLink } from 'waku'

// TextLink: 通常のテキストリンク用コンポーネント
export interface TextLinkProps extends Omit<YamadaLinkProps, 'href'> {
  to?: ComponentProps<typeof WakuLink>['to']
  href?: string
}

export function TextLink({
  to,
  href,
  children,
  external,
  as,
  ...props
}: TextLinkProps) {
  // 外部リンクまたはhrefが指定されている場合は通常のYamada Link
  if (external || href) {
    return (
      <YamadaLink
        href={href}
        external={external ?? false}
        {...(as ? { as } : {})}
        {...props}
      >
        {children}
      </YamadaLink>
    )
  }

  // 内部リンクの場合またはasが指定されている場合はWaku Linkを使用
  if (to || as === WakuLink) {
    const linkProps = to ? { to } : {}
    return (
      <YamadaLink as={as || WakuLink} {...linkProps} {...props}>
        {children}
      </YamadaLink>
    )
  }

  // デフォルトはYamada Link
  return (
    <YamadaLink {...(as ? { as } : {})} {...props}>
      {children}
    </YamadaLink>
  )
}

TextLink.displayName = 'TextLink'

// ButtonLink: ボタンスタイルのリンク用コンポーネント
export interface ButtonLinkProps extends Omit<ButtonProps, 'as'> {
  to?: ComponentProps<typeof WakuLink>['to']
  href?: string
  external?: boolean
}

export function ButtonLink({
  to,
  href,
  external,
  children,
  ...props
}: ButtonLinkProps) {
  // 外部リンクまたはhrefが指定されている場合は通常のアンカータグ
  if (external || href) {
    // biome-ignore lint/correctness/noUnusedVariables: refを分離するために必要
    const { ref, ...anchorProps } = props
    return (
      <Button
        as="a"
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...anchorProps}
      >
        {children}
      </Button>
    )
  }

  // 内部リンクの場合はWaku Linkを使用
  if (to) {
    // biome-ignore lint/correctness/noUnusedVariables: refを分離するために必要
    const { ref, ...linkProps } = props
    return (
      <Button as={WakuLink} to={to} {...linkProps}>
        {children}
      </Button>
    )
  }

  // デフォルトはbutton要素
  return <Button {...props}>{children}</Button>
}

ButtonLink.displayName = 'ButtonLink'
