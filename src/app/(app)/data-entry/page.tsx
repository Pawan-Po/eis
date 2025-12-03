import { PageHeader } from "@/app/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { energyTypes } from "@/lib/data";
import { Download, FileUp } from "lucide-react";

export default function DataEntryPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Data Entry"
        description="Submit new energy data via the form or by uploading a file."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Manual Data Submission</CardTitle>
                    <CardDescription>Fill in the details for a new data record.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="energy-type">Energy Type</Label>
                            <Select>
                                <SelectTrigger id="energy-type">
                                    <SelectValue placeholder="Select energy type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {energyTypes.map(type => (
                                        <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="region">Region/Dzongkhag</Label>
                            <Input id="region" placeholder="e.g., Thimphu" />
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="value">Value</Label>
                            <Input id="value" type="number" placeholder="e.g., 1500" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="date">Date of Record</Label>
                            <Input id="date" type="date" />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea id="notes" placeholder="Any additional notes or comments..." />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Submit Data</Button>
                </CardFooter>
            </Card>
        </div>
        <div className="md:col-span-1">
            <Card className="h-full flex flex-col">
                 <CardHeader>
                    <CardTitle>Upload Template</CardTitle>
                    <CardDescription>Use the standardized Excel template for bulk uploads.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-muted rounded-lg">
                    <FileUp className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-2">Drag & drop your file here or</p>
                    <Button variant="outline">Browse Files</Button>
                </CardContent>
                <CardFooter>
                    <Button variant="link" className="w-full text-muted-foreground">
                        <Download className="mr-2 h-4 w-4" />
                        Download Template
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
