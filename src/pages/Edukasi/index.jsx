import React from "react";
import { FileText, Download, BookOpen, Video } from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../../components/ui/Tabs";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

export default function Edukasi() {
  const { modules, laws } = useP4GNData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Pustaka Data & Edukasi
        </h1>
        <p className="text-slate-500">
          Akses regulasi, modul pembelajaran, dan materi kampanye P4GN.
        </p>
      </div>

      <Tabs defaultValue="regulasi" className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="regulasi">Regulasi & Hukum</TabsTrigger>
          <TabsTrigger value="edukasi">Materi Edukasi</TabsTrigger>
        </TabsList>

        {/* TAB 1: Regulasi */}
        <TabsContent value="regulasi" className="space-y-4">
          {laws.map((law) => (
            <Card
              key={law.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{law.title}</h4>
                  <p className="text-sm text-slate-500">{law.about}</p>
                  <span className="inline-block mt-1 text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">
                    Tahun: {law.year}
                  </span>
                </div>
              </div>
              <Button size="sm" variant="secondary" icon={Download}>
                Unduh PDF
              </Button>
            </Card>
          ))}
        </TabsContent>

        {/* TAB 2: Edukasi */}
        <TabsContent
          value="edukasi"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {modules.map((mod) => (
            <Card key={mod.id} className="flex flex-col h-full">
              <div className="aspect-video bg-slate-100 rounded-lg mb-4 flex items-center justify-center text-slate-400">
                {mod.type === "Video" ? (
                  <Video className="w-12 h-12" />
                ) : (
                  <BookOpen className="w-12 h-12" />
                )}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary bg-blue-50 px-2 py-0.5 rounded-full uppercase">
                  {mod.category}
                </span>
                <span className="text-xs text-slate-400">• {mod.size}</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{mod.title}</h3>
              <p className="text-sm text-slate-500 mb-4 flex-1">
                {mod.description}
              </p>
              <Button className="w-full">Download {mod.type}</Button>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
