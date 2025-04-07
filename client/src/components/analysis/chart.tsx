import { Label, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils"; // Assuming you have a utility for conditional class names
import { useTranslation } from "react-i18next";

interface OverallScoreChartProps {
  overallScore: number;
  docType: string; // Add docType to the props
  createdAt: string; // prop for createdAt date
}

interface PieChartData {
  name: string;
  value: number;
  fill: string;
}

interface ScoreResult {
  color: string;
  text: string;
}

const CustomLabel = ({
  viewBox,
  overallScore,
}: {
  viewBox: any;
  overallScore: number;
}) => {
  if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
    return null;
  }

  const getScore = (): ScoreResult => {
    if (overallScore > 70) return { color: "fill-green-500", text: "Good" };
    if (overallScore < 50) return { color: "fill-red-500", text: "Bad" };
    return { color: "fill-yellow-600", text: "Average" };
  };

  const scoreTrend = getScore();

  return (
    <text
      x={viewBox.cx}
      y={viewBox.cy}
      textAnchor="middle"
      dominantBaseline="middle"
    >
      <tspan
        x={viewBox.cx}
        y={viewBox.cy}
        className="fill-foreground text-3xl font-bold"
      >
        {overallScore}
      </tspan>
      <tspan
        x={viewBox.cx}
        y={(viewBox.cy || 0) + 24}
        className={cn(scoreTrend.color, "font-bold", "text-xl")}
      >
        {scoreTrend.text}
      </tspan>
    </text>
  );
};

export default function OverallScoreChart({
  overallScore,
  docType, // Receive docType as a prop
  createdAt, // Receive createdAt as a prop
}: OverallScoreChartProps) {
  const {t } = useTranslation(); // Assuming you have a translation function

  const getScoreColor = (): string => {
    if (overallScore > 70) return "hsl(var(--chart-2))"; // Greenish color
    if (overallScore < 50) return "hsl(var(--chart-1))"; // Reddish color
    return "hsl(var(--chart-4))"; // Yellowish color
  };

  const getConcernColor = (scoreColor: string): string => {
    if (scoreColor === "hsl(var(--chart-2))") return "hsl(var(--chart-1))"; // If score is good (greenish), concerns are reddish
    if (scoreColor === "hsl(var(--chart-1))") return "hsl(var(--chart-2))"; // If score is bad (reddish), concerns are greenish
    return "hsl(var(--chart-2))"; // If score is average (yellowish), concerns are a secondary color
  };

  const scoreColor = getScoreColor();
  const concernColor = getConcernColor(scoreColor);

  const pieChartData: PieChartData[] = [
    {
      name: t("concerns"),
      value: 100 - overallScore,
      fill: concernColor,
    },
    {
      name: t("reassurance"),
      value: overallScore,
      fill: scoreColor,
    },
  ];

  const chartConfig = {
    value: {
      label: "value",
    },
    Concerns: {
      label: "Concerns",
      color: concernColor,
    },
    Reassurances: {
      label: "Reassurances",
      color: scoreColor,
    },
  } satisfies ChartConfig;

  return (
    <Card className="flex flex-col border-0 shadow-none">
      <CardHeader className="items-center pb-0">
        <CardTitle>{docType}</CardTitle>
        <CardDescription>
          {new Date(createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={pieChartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                paddingAngle={0}
              >
                <Label
                  content={
                    <CustomLabel
                      viewBox={undefined}
                      overallScore={overallScore}
                    />
                  }
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="leading-none text-muted-foreground text-center">
          This score represents the overall concern and reassurances identified
          in the data.{/* TODO Translate */}
        </div>
      </CardFooter>
    </Card>
  );
}
