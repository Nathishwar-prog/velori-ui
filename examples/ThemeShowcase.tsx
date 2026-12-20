import { useState } from "react";
import {
  ThemeSurface,
  Button,
  Card,
  SpotlightCard,
  BorderBeam,
  Badge,
  Field,
  Input,
  Switch,
  Progress,
  Avatar,
  AvatarGroup,
  AnimatedTabs,
  AnimatedTabsList,
  AnimatedTabsTrigger,
  AnimatedTabsContent,
  Select,
  type ThemePalette,
} from "@velori/ui";
import { Icon, ArrowRight, Plus, Check } from "@velori/ui/icons";

const palettes: { id: ThemePalette; label: string }[] = [
  { id: "glacier", label: "Glacier Blue" },
  { id: "cherry", label: "Cherry Cola" },
  { id: "aqua", label: "Tropical Aqua" },
  { id: "lavender", label: "Lavender" },
  { id: "pistachio", label: "Pistachio" },
];
export function ThemeShowcase() {
  const [palette, setPalette] = useState<ThemePalette>("glacier");
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [motion, setMotion] = useState<"subtle" | "expressive" | "none">(
    "expressive",
  );
  const [joined, setJoined] = useState(false);
  return (
    <section aria-label="Palette studio" className="palette-studio">
      <div className="demo-row studio-controls">
        <Select
          aria-label="Studio palette"
          value={palette}
          onChange={(e) => setPalette(e.target.value as ThemePalette)}
        >
          {palettes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Studio appearance"
          value={theme}
          onChange={(e) => setTheme(e.target.value as typeof theme)}
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="system">System</option>
        </Select>
        <Select
          aria-label="Studio motion"
          value={motion}
          onChange={(e) => setMotion(e.target.value as typeof motion)}
        >
          <option value="expressive">Expressive motion</option>
          <option value="subtle">Subtle motion</option>
          <option value="none">No CSS motion</option>
        </Select>
      </div>
      <ThemeSurface
        palette={palette}
        theme={theme}
        motion={motion}
        className="studio-surface"
        data-testid="studio-surface"
      >
        <div className="studio-heading">
          <Badge>VELORI / CHROMATIC COLLECTION</Badge>
          <span className="studio-edition">05 palettes · one system</span>
        </div>
        <div className="studio-hero">
          <div>
            <p className="studio-kicker">COLOR THAT MOVES YOU</p>
            <h2>
              Made to feel
              <br />
              <span>extraordinary.</span>
            </h2>
            <p>
              Soft light. Tactile surfaces. A little motion.
              <br />
              Your next interface starts here.
            </p>
            <div className="demo-row">
              <Button
                effect="sheen"
                size="lg"
                rounded
                rightIcon={<Icon icon={joined ? Check : ArrowRight} />}
                onClick={() => setJoined(!joined)}
              >
                {joined ? "You’re on the list" : "Start something great"}
              </Button>
              <Button
                effect="glow"
                variant="outline"
                rounded
                onClick={() =>
                  document
                    .getElementById("studio-toolkit")
                    ?.scrollIntoView({ behavior: "instant" })
                }
              >
                Explore the details
              </Button>
            </div>
          </div>
          <div
            className="studio-swatches"
            aria-label={`${palettes.find((p) => p.id === palette)?.label} six color swatches`}
            role="img"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} style={{ background: `var(--vl-palette-${n})` }} />
            ))}
          </div>
        </div>
        <div className="studio-grid" id="studio-toolkit">
          <SpotlightCard className="studio-project">
            <div className="studio-heading">
              <Badge>WORKSPACE</Badge>
              <Icon icon={Plus} />
            </div>
            <h3>Your next big idea.</h3>
            <p>
              A focused space for ambitious teams. Hover to follow the light.
            </p>
            <div className="studio-number">
              8,420<span>+18.4% this month</span>
            </div>
            <Progress aria-label="Workspace capacity" value={72} />
            <div className="studio-heading">
              <AvatarGroup>
                <Avatar alt="Nathish" fallback="N" />
                <Avatar alt="Ela" fallback="E" />
                <Avatar alt="Arun" fallback="A" />
              </AvatarGroup>
              <Button
                variant="ghost"
                effect="lift"
                size="sm"
                rightIcon={<Icon icon={ArrowRight} />}
              >
                View workspace
              </Button>
            </div>
          </SpotlightCard>
          <Card effect="lift" className="studio-settings">
            <h3>A personal touch.</h3>
            <Field
              label="Project name"
              description="Make it something memorable."
            >
              <Input placeholder="Studio North" />
            </Field>
            <label className="studio-heading">
              Live collaboration
              <Switch aria-label="Live collaboration" defaultChecked />
            </label>
            <AnimatedTabs defaultValue="design">
              <AnimatedTabsList aria-label="Studio tools">
                <AnimatedTabsTrigger value="design">Design</AnimatedTabsTrigger>
                <AnimatedTabsTrigger value="build">Build</AnimatedTabsTrigger>
                <AnimatedTabsTrigger value="ship">Ship</AnimatedTabsTrigger>
              </AnimatedTabsList>
              <AnimatedTabsContent value="design">
                Every detail belongs.
              </AnimatedTabsContent>
              <AnimatedTabsContent value="build">
                Compose with native controls.
              </AnimatedTabsContent>
              <AnimatedTabsContent value="ship">
                Ready for your next release.
              </AnimatedTabsContent>
            </AnimatedTabs>
          </Card>
          <BorderBeam animated={false}>
            <Card effect="glow" className="studio-actions">
              <Badge>THE FINISHING TOUCH</Badge>
              <h3>
                Good things
                <br />
                are taking shape.
              </h3>
              <p>
                Try sheen, lift, and glow. Motion stays quiet when you need it
                to.
              </p>
              <div className="demo-row">
                <Button effect="sheen">Sheen</Button>
                <Button effect="lift" variant="secondary">
                  Lift
                </Button>
                <Button effect="glow" variant="outline">
                  Glow
                </Button>
              </div>
              <div className="demo-row">
                <Button disabled effect="sheen">
                  Unavailable
                </Button>
                <Button loading effect="lift">
                  Saving
                </Button>
              </div>
            </Card>
          </BorderBeam>
        </div>
        <div className="studio-footer">
          <span>
            {palettes.find((p) => p.id === palette)?.label} / {theme}
          </span>
          <span>Built to be yours.</span>
        </div>
      </ThemeSurface>
    </section>
  );
}
