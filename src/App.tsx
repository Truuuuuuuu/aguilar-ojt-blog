import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import Home from "./pages/Home"
import Weekly from "./pages/Weekly"
import Socials from "./pages/Socials"

export function App() {
  return (
    <main className="flex w-full justify-center">
      <Tabs defaultValue="home" className="mx-auto w-full max-w-5xl p-5">
        <TabsList
          variant="line"
          className="sticky top-0 z-50 flex w-full justify-center bg-background"
        >
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="socials">Socials</TabsTrigger>
        </TabsList>
        <TabsContent value="home">
          <Home />
        </TabsContent>

        <TabsContent value="weekly">
          <Weekly />
        </TabsContent>

        <TabsContent value="socials">
          <Socials />
        </TabsContent>
      </Tabs>
    </main>
  )
}

export default App
