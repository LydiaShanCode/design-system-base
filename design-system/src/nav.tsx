import { IconsPage, IconTransitionsPage } from './pages/AnimatedIcons'
import { SliderPage } from './pages/Slider'
import { AeroMaterials } from './pages/AeroMaterials'
import {Materials} from './pages/Materials'
import type { ComponentType } from 'react'
import { CheckMotion, MenuMotion, PressMotion, ToggleMotion, TooltipMotion } from './pages/animations'
import { Colors, Radius, Shadows, SurfaceElevation } from './pages/foundations'
import {
  AvatarPage,
  BadgePage,
  ButtonPage,
  CardPage,
  CheckboxPage,
  DropdownPage,
  PressablePage,
  RichTextPage,
  IconButtonPage,
  InputPage,
  KbdPage,
  LabelPage,
  MenuPage,
  PriorityPage,
  StatusPage,
  SwitchPage,
  TabsPage,
  TooltipPage,
} from './pages/primitives'
import { SKILL_PAGES, SkillsOverview } from './pages/skills'
import { SoundOverview, SoundPalette } from './pages/sound'
import { Caption, Code, FontFamilies, Headings, Text } from './pages/typography'

export type Page = { slug: string; title: string; Component?: ComponentType }
export type Group = { title: string; pages: Page[] }

export const GROUPS: Group[] = [
  { title: 'Introduction', pages: [{ slug: '', title: 'Introduction' }] },
  {
    title: 'Foundations',
    pages: [
      { slug: 'aero', title: 'Brand & materials', Component: AeroMaterials },
      { slug: 'letterpress', title: 'Brand & materials', Component: Materials },
      { slug: 'colors', title: 'Colors', Component: Colors },
      { slug: 'icons', title: 'Icons', Component: IconsPage },
      { slug: 'letterpress/elevation', title: 'Surface elevation', Component: SurfaceElevation },
      { slug: 'radius', title: 'Radius', Component: Radius },
      { slug: 'shadows', title: 'Shadows', Component: Shadows },
    ],
  },
  {
    title: 'Typography',
    pages: [
      { slug: 'font-families', title: 'Font families', Component: FontFamilies },
      { slug: 'headings', title: 'Headings', Component: Headings },
      { slug: 'text', title: 'Text', Component: Text },
      { slug: 'caption', title: 'Caption', Component: Caption },
      { slug: 'code', title: 'Code', Component: Code },
    ],
  },
  {
    title: 'Animations',
    pages: [
      { slug: 'icon-transitions', title: 'Icon transitions', Component: IconTransitionsPage },
      { slug: 'button-press', title: 'Button press', Component: PressMotion },
      { slug: 'switch-toggle', title: 'Switch toggle', Component: ToggleMotion },
      { slug: 'checkbox-check', title: 'Checkbox check', Component: CheckMotion },
      { slug: 'menu-open', title: 'Menu open', Component: MenuMotion },
      { slug: 'tooltip-delay', title: 'Tooltip', Component: TooltipMotion },
    ],
  },
  {
    title: 'Sound UI',
    pages: [
      { slug: 'sound', title: 'Overview', Component: SoundOverview },
      { slug: 'sounds', title: 'Sounds', Component: SoundPalette },
    ],
  },
  {
    title: 'Primitives',
    pages: [
      { slug: 'avatar', title: 'Avatar', Component: AvatarPage },
      { slug: 'badge', title: 'Badge', Component: BadgePage },
      { slug: 'button', title: 'Button', Component: ButtonPage },
      { slug: 'card', title: 'Card', Component: CardPage },
      { slug: 'checkbox', title: 'Checkbox', Component: CheckboxPage },
      { slug: 'dropdown', title: 'Dropdown', Component: DropdownPage },
      { slug: 'icon-button', title: 'Icon button', Component: IconButtonPage },
      { slug: 'input', title: 'Input', Component: InputPage },
      { slug: 'kbd', title: 'Kbd', Component: KbdPage },
      { slug: 'label', title: 'Label', Component: LabelPage },
      { slug: 'menu', title: 'Menu', Component: MenuPage },
      { slug: 'pressable', title: 'Pressable', Component: PressablePage },
      { slug: 'priority-icon', title: 'Priority icon', Component: PriorityPage },
      { slug: 'rich-text', title: 'Rich text', Component: RichTextPage },
      { slug: 'status-icon', title: 'Status icon', Component: StatusPage },
      { slug: 'slider', title: 'Slider', Component: SliderPage },
      { slug: 'switch', title: 'Switch', Component: SwitchPage },
      { slug: 'tabs', title: 'Tabs', Component: TabsPage },
      { slug: 'tooltip', title: 'Tooltip', Component: TooltipPage },
    ],
  },
  {
    title: 'Skills',
    pages: [{ slug: 'skills', title: 'Overview', Component: SkillsOverview }, ...SKILL_PAGES],
  },
]

function LetterpressColors() { return <Colors letterpress /> }
function LetterpressShadows() { return <Shadows letterpress /> }
function AeroColors() { return <Colors aero /> }
function AeroRadius() { return <Radius aero /> }

// Keep the original brand key for saved preferences and existing CSS consumers.
export function brandSlug(brand: string) {
  return brand === 'quiet-luxury' ? 'letterpress' : brand
}

export function groupsForBrand(brand: string) {
  return GROUPS.map(group => ({
    ...group,
    pages: group.pages
      .filter(page => page.Component !== SurfaceElevation || brand === 'quiet-luxury')
      .filter(page => (page.Component !== Materials && page.Component !== AeroMaterials) || page.slug === brandSlug(brand))
      .map(page => {
        if (brand === 'quiet-luxury' && page.Component === Colors) return { ...page, Component: LetterpressColors }
        if (brand === 'quiet-luxury' && page.Component === Shadows) return { ...page, Component: LetterpressShadows }
        if (brand !== 'aero') return page
        if (page.Component === Radius) return { ...page, Component: AeroRadius }
        if (page.Component === Colors) return { ...page, Component: AeroColors }
        return page
      }),
  }))
}
