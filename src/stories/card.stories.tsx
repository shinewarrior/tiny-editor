import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const meta = preview.meta({
  title: "UI/Card",
  component: Card,
  args: {
    className: "w-96",
    children: (
      <>
        <CardHeader>
          <CardTitle>Meeting notes</CardTitle>
          <CardDescription>Edited 5 minutes ago</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm">
              Share
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            Agreed on the scope for the first release and split up the work.
          </p>
        </CardContent>
        <CardFooter>
          <Button size="sm">Open</Button>
        </CardFooter>
      </>
    ),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Small = meta.story({ args: { size: "sm" } })
