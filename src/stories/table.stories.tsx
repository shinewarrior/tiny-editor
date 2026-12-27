import preview from "../../.storybook/preview"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const documents = [
  { id: "notes", name: "Meeting notes", author: "Ada", words: 840 },
  { id: "roadmap", name: "Roadmap", author: "Grace", words: 1260 },
  { id: "ideas", name: "Ideas", author: "Katherine", words: 310 },
]

const header = (
  <TableHeader>
    <TableHead isRowHeader>Name</TableHead>
    <TableHead>Author</TableHead>
    <TableHead className="text-right">Words</TableHead>
  </TableHeader>
)

const rows = documents.map((document) => (
  <TableRow key={document.id} id={document.id}>
    <TableCell className="font-medium">{document.name}</TableCell>
    <TableCell>{document.author}</TableCell>
    <TableCell className="text-right tabular-nums">{document.words}</TableCell>
  </TableRow>
))

const meta = preview.meta({
  title: "UI/Table",
  component: Table,
})

export const Default = meta.story({
  render: () => (
    <div className="w-lg">
      <Table aria-label="Documents">
        {header}
        <TableBody>{rows}</TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell />
            <TableCell className="text-right tabular-nums">2410</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <TableCaption>Documents edited this week.</TableCaption>
    </div>
  ),
})

export const Selectable = meta.story({
  render: () => (
    <div className="w-lg">
      <Table
        aria-label="Documents"
        selectionMode="multiple"
        defaultSelectedKeys={["roadmap"]}
      >
        {header}
        <TableBody>{rows}</TableBody>
      </Table>
    </div>
  ),
})
