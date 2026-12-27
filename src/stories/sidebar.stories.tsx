import preview from "../../.storybook/preview"
import {
  FileTextIcon,
  GearIcon,
  HouseIcon,
  PlusIcon,
} from "@phosphor-icons/react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const meta = preview.meta({
  title: "UI/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
    // The sidebar is fixed to the viewport, so docs need an iframe per story.
    docs: { story: { inline: false, height: "480px" } },
  },
  args: {
    children: (
      <>
        <SidebarHeader className="group-data-[collapsible=icon]:hidden">
          <SidebarInput aria-label="Search" placeholder="Search…" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupAction aria-label="New document">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="Home">
                    <HouseIcon />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Documents">
                    <FileTextIcon />
                    <span>Documents</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>12</SidebarMenuBadge>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#">
                        Meeting notes
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#">
                        Roadmap
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <GearIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </>
    ),
  },
  argTypes: {
    side: { control: "inline-radio", options: ["left", "right"] },
    variant: {
      control: "inline-radio",
      options: ["sidebar", "floating", "inset"],
    },
    collapsible: {
      control: "inline-radio",
      options: ["offcanvas", "icon", "none"],
    },
    children: { control: false },
  },
  render: (args) => {
    const inset = (
      <SidebarInset>
        <header className="flex items-center gap-2 border-b p-3 text-sm">
          <SidebarTrigger />
          Meeting notes
        </header>
        <div className="p-6 text-sm text-muted-foreground">
          Toggle the sidebar with the button or Ctrl/⌘ B.
        </div>
      </SidebarInset>
    )

    return (
      <SidebarProvider>
        {args.side === "right" && inset}
        <Sidebar {...args} />
        {args.side !== "right" && inset}
      </SidebarProvider>
    )
  },
})

export const Default = meta.story()

export const CollapsibleToIcons = meta.story({ args: { collapsible: "icon" } })

export const Floating = meta.story({ args: { variant: "floating" } })

export const Inset = meta.story({ args: { variant: "inset" } })

export const RightSide = meta.story({ args: { side: "right" } })

export const Loading = meta.story({
  args: {
    children: (
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            {[1, 2, 3, 4].map((key) => (
              <SidebarMenuItem key={key}>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    ),
  },
})
