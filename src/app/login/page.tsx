import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from 'next/link';

export default function LoginPage() {
  const logo = PlaceHolderImages.find(p => p.id === 'bhutan-logo');

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
            {logo && (
                <div className="mx-auto mb-4">
                    <Image
                        src={logo.imageUrl}
                        alt={logo.description}
                        width={80}
                        height={80}
                        className="rounded-full"
                        data-ai-hint={logo.imageHint}
                    />
                </div>
            )}
          <CardTitle className="text-2xl">Bhutan EIS Login</CardTitle>
          <CardDescription>Enter your credentials to access the system</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="user@gov.bt" required defaultValue="admin@gov.bt" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required defaultValue="password" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Link href="/dashboard" className="w-full">
            <Button className="w-full">Sign in</Button>
          </Link>
          <p className="text-xs text-center text-muted-foreground">
            This is a prototype. Click Sign In to continue.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
