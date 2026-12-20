import { ThemeShowcase } from "./ThemeShowcase.js";
import { useState } from "react";
import {
  Button,
  IconButton,
  ButtonGroup,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Slider,
  OTPInput,
  Card,
  Badge,
  Avatar,
  AvatarGroup,
  Separator,
  Skeleton,
  Spinner,
  EmptyState,
  Alert,
  Progress,
  StatCard,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  Pagination,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  Tooltip,
  Popover,
  PopoverTrigger,
  PopoverContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastViewport,
  CopyButton,
  PasswordInput,
  SearchInput,
  FileUpload,
  Stepper,
  Timeline,
  TimelineItem,
  SpotlightCard,
  BorderBeam,
  AnimatedTabs,
  AnimatedTabsList,
  AnimatedTabsTrigger,
  AnimatedTabsContent,
  Reveal,
  NumberTicker,
  CopyCommand,
  ComponentPreview,
  BentoGrid,
  BentoItem,
  AnimatedList,
  AsyncButton,
} from "@velori/ui";
import { Combobox } from "@velori/ui/combobox";
import { CommandPalette } from "@velori/ui/command-palette";
import { DataTable } from "@velori/ui/data-table";
import { Icon, Plus, ArrowRight } from "@velori/ui/icons";

const members = [
  { id: "nathish", name: "Nathish", role: "Developer" },
  { id: "ela", name: "Ela", role: "Designer" },
  { id: "arun", name: "Arun", role: "Reviewer" },
];
export function App() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [palette, setPalette] = useState("");
  const [toast, setToast] = useState(false);
  const [command, setCommand] = useState(false);
  const [count, setCount] = useState(1240);
  const [list, setList] = useState(members);
  const [page, setPage] = useState(1);
  return (
    <div
      data-vl-theme={theme}
      data-vl-palette={palette || undefined}
      className={`demo${palette ? " vl-theme-surface" : ""}`}
    >
      <header>
        <div>
          <Badge>VELORI / PRECISION STUDIO</Badge>
          <h1>Details make the difference.</h1>
          <p>Considered surfaces. Clear interactions. Room to create.</p>
        </div>
        <div className="demo-stack">
          <Select
            aria-label="Gallery palette"
            value={palette}
            onChange={(e) => setPalette(e.target.value)}
          >
            <option value="">Precision Studio</option>
            <option value="glacier">Glacier Blue</option>
            <option value="cherry">Cherry Cola</option>
            <option value="aqua">Tropical Aqua</option>
            <option value="lavender">Lavender</option>
            <option value="pistachio">Pistachio</option>
          </Select>
          <Select
            aria-label="Gallery theme"
            value={theme}
            onChange={(e) => setTheme(e.target.value as typeof theme)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </Select>
        </div>
      </header>
      <main>
        <ThemeShowcase />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link href="#actions">Library</Link>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <span aria-current="page">Studio</span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <BentoGrid>
          <BentoItem span={2}>
            <h2 id="actions">A quiet kind of confidence.</h2>
            <p>
              Native controls, expressive composition, and accessible
              foundations.
            </p>
            <ButtonGroup aria-label="Project actions">
              <Button rightIcon={<Icon icon={ArrowRight} />}>
                Create project
              </Button>
              <Button variant="outline">Explore library</Button>
              <IconButton aria-label="Add project">
                <Icon icon={Plus} />
              </IconButton>
            </ButtonGroup>
          </BentoItem>
          <SpotlightCard>
            <StatCard
              label="Active projects"
              value={<NumberTicker value={count} />}
              detail="Your workspace, at a glance"
            />
            <Button variant="ghost" onClick={() => setCount((c) => c + 125)}>
              Update metric
            </Button>
          </SpotlightCard>
        </BentoGrid>
        <section>
          <h2>Actions & states</h2>
          <div className="demo-row">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button variant="success">Confirm</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Saving</Button>
            <AsyncButton status="success">Save changes</AsyncButton>
            <AsyncButton status="error">Save changes</AsyncButton>
          </div>
        </section>
        <section>
          <h2>Make every field clear.</h2>
          <div className="demo-grid">
            <Card>
              <form onSubmit={(e) => e.preventDefault()} className="demo-stack">
                <Field
                  label="Full name"
                  description="Shown on your public profile"
                >
                  <Input name="name" placeholder="Nathish" />
                </Field>
                <Field label="Email" error="Enter a valid work email">
                  <Input name="email" defaultValue="invalid" />
                </Field>
                <Field label="Password">
                  <PasswordInput name="password" autoComplete="new-password" />
                </Field>
                <Field label="About you">
                  <Textarea name="bio" placeholder="What are you building?" />
                </Field>
                <Field label="Role">
                  <Select name="role">
                    <option>Developer</option>
                    <option>Designer</option>
                  </Select>
                </Field>
                <Button type="submit">Save profile</Button>
              </form>
            </Card>
            <Card className="demo-stack">
              <Combobox
                label="Location"
                name="location"
                options={[
                  { id: "chennai", label: "Chennai" },
                  { id: "salem", label: "Salem" },
                  { id: "krishnagiri", label: "Krishnagiri" },
                ]}
              />
              <SearchInput
                aria-label="Search library"
                placeholder="Search components"
              />
              <Field label="Verification code">
                <OTPInput name="otp" />
              </Field>
              <label>
                <Checkbox name="terms" /> I accept the terms
              </label>
              <label className="demo-row">
                <Switch name="notifications" /> Email notifications
              </label>
              <fieldset>
                <legend>Plan</legend>
                <RadioGroup defaultValue="free" name="plan" aria-label="Plan">
                  <label>
                    <RadioGroupItem value="free" /> Free
                  </label>
                  <label>
                    <RadioGroupItem value="pro" /> Pro
                  </label>
                </RadioGroup>
              </fieldset>
              <label id="volume-label">Volume</label>
              <Slider
                aria-labelledby="volume-label"
                thumbLabels={["Volume"]}
                defaultValue={[40]}
              />
            </Card>
          </div>
        </section>
        <section>
          <h2>Navigation with purpose</h2>
          <AnimatedTabs defaultValue="overview">
            <AnimatedTabsList aria-label="Project sections">
              <AnimatedTabsTrigger value="overview">
                Overview
              </AnimatedTabsTrigger>
              <AnimatedTabsTrigger value="activity">
                Activity and a longer label
              </AnimatedTabsTrigger>
              <AnimatedTabsTrigger value="billing" disabled>
                Billing
              </AnimatedTabsTrigger>
            </AnimatedTabsList>
            <AnimatedTabsContent value="overview">
              <Alert>All services are operating normally.</Alert>
            </AnimatedTabsContent>
            <AnimatedTabsContent value="activity">
              <Timeline>
                <TimelineItem>
                  <time>09:00</time> Project created
                </TimelineItem>
                <TimelineItem>
                  <time>09:30</time> Team invited
                </TimelineItem>
              </Timeline>
            </AnimatedTabsContent>
          </AnimatedTabs>
          <Tabs defaultValue="one">
            <TabsList aria-label="Plain tabs">
              <TabsTrigger value="one">Design</TabsTrigger>
              <TabsTrigger value="two">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="one">
              Design tokens belong to your application.
            </TabsContent>
            <TabsContent value="two">Import the stylesheet once.</TabsContent>
          </Tabs>
          <Accordion type="single" collapsible>
            <AccordionItem value="install">
              <AccordionTrigger>Does Velori require Tailwind?</AccordionTrigger>
              <AccordionContent>
                No. Import the standalone stylesheet and render a component.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Pagination page={page} pageCount={8} onPageChange={setPage} />
        </section>
        <section>
          <h2>Focus on the task.</h2>
          <div className="demo-row">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Update your workspace name.
                </DialogDescription>
                <Field label="Workspace name">
                  <Input defaultValue="Precision Studio" />
                </Field>
                <DialogClose asChild>
                  <Button>Done</Button>
                </DialogClose>
              </DialogContent>
            </Dialog>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="danger">Delete project</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  This example does not delete data.
                </AlertDialogDescription>
                <AlertDialogCancel asChild>
                  <Button variant="outline">Cancel</Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                  <Button variant="danger">Confirm deletion</Button>
                </AlertDialogAction>
              </AlertDialogContent>
            </AlertDialog>
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline">Open drawer</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerTitle>Workspace details</DrawerTitle>
                <DrawerDescription>
                  Additional project settings.
                </DrawerDescription>
                <DrawerClose asChild>
                  <Button>Close drawer</Button>
                </DrawerClose>
              </DrawerContent>
            </Drawer>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Share</Button>
              </PopoverTrigger>
              <PopoverContent aria-label="Share project">
                <CopyButton text="https://example.com/project">
                  Copy project link
                </CopyButton>
              </PopoverContent>
            </Popover>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">More actions</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => setToast(true)}>
                  Rename project
                </DropdownMenuItem>
                <DropdownMenuItem disabled>Archive</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Tooltip content="Create another project">
              <Button variant="ghost">Hover or focus</Button>
            </Tooltip>
            <Button onClick={() => setToast(true)}>Show toast</Button>
            <Button onClick={() => setCommand(true)}>Open commands</Button>
          </div>
          <CommandPalette
            open={command}
            onOpenChange={setCommand}
            commands={[
              {
                id: "metric",
                label: "Update project count",
                onSelect: () => setCount((c) => c + 1),
              },
              {
                id: "toast",
                label: "Show notification",
                onSelect: () => setToast(true),
              },
            ]}
          />
        </section>
        <section>
          <h2>Useful, expressive details.</h2>
          <div className="demo-grid">
            <BorderBeam>
              <Card>
                <h3>Ready to build?</h3>
                <CopyCommand />
                <Separator />
                <AvatarGroup>
                  <Avatar alt="Nathish" fallback="N" />
                  <Avatar alt="Ela" fallback="E" />
                </AvatarGroup>
                <p>
                  <Badge tone="success">Published</Badge>{" "}
                  <Badge tone="warning">Needs review</Badge>
                </p>
                <Progress aria-label="Setup completion" value={65} />
              </Card>
            </BorderBeam>
            <Card>
              <Stepper
                current="review"
                steps={[
                  { id: "setup", label: "Setup" },
                  { id: "review", label: "Review" },
                  { id: "launch", label: "Launch" },
                ]}
              />
              <Separator />
              <Reveal>
                <p>Content is visible even before JavaScript runs.</p>
              </Reveal>
              <AnimatedList
                items={list}
                getKey={(item) => item.id}
                renderItem={(item) => (
                  <Button variant="ghost">{item.name}</Button>
                )}
              />
              <Button
                variant="outline"
                onClick={() => setList([...list].reverse())}
              >
                Reverse list
              </Button>
            </Card>
            <FileUpload
              label="Project assets"
              accept=".png,.jpg,.pdf"
              multiple
              maxFiles={3}
              maxSize={5000000}
            />
            <Card>
              <Skeleton style={{ width: "60%", height: 24 }} />
              <Skeleton style={{ marginTop: 12 }} />
              <Spinner />
              <EmptyState
                title="No drafts yet"
                description="Your next idea starts here."
              >
                <Button variant="outline">New draft</Button>
              </EmptyState>
            </Card>
          </div>
        </section>
        <section>
          <h2>One package. Your visual language.</h2>
          <ComponentPreview
            preview={<Button>Preview button</Button>}
            code={
              'import { Button } from "@velori/ui";\n\n<Button>Preview button</Button>'
            }
          />
        </section>
        <section>
          <h2>Workspace members</h2>
          <DataTable
            caption="Team directory"
            rows={members}
            columns={[
              {
                id: "name",
                header: "Name",
                value: (r) => r.name,
                sortable: true,
              },
              {
                id: "role",
                header: "Role",
                value: (r) => r.role,
                sortable: true,
              },
            ]}
            getRowId={(r) => r.id}
            selectable
            pageSize={2}
          />
        </section>
      </main>
      <footer>Precision Studio · Velori UI · React components</footer>
      <ToastProvider>
        <Toast open={toast} onOpenChange={setToast}>
          <ToastTitle>Changes saved</ToastTitle>
          <ToastDescription>Your workspace is up to date.</ToastDescription>
          <ToastClose asChild>
            <Button variant="ghost" size="sm">
              Dismiss
            </Button>
          </ToastClose>
        </Toast>
        <ToastViewport />
      </ToastProvider>
    </div>
  );
}
