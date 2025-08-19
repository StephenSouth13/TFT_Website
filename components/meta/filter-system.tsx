"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Filter, X } from "lucide-react"

const sets = [
  { id: "set13", name: "Set 13: Into the Arcane", current: true },
  { id: "set12", name: "Set 12: Magic n' Mayhem", current: false },
  { id: "set11", name: "Set 11: Inkborn Fables", current: false },
]

const traits = [
  "Arcane",
  "Black Rose",
  "Conqueror",
  "Dominator",
  "Enforcer",
  "Family",
  "Firelight",
  "Form Swapper",
  "High Roller",
  "Junker King",
  "Pit Fighter",
  "Quickstriker",
  "Rebel",
  "Scrap",
  "Sniper",
  "Sorcerer",
  "Watcher",
]

const ranks = [
  { id: "all", name: "Tất cả rank" },
  { id: "iron", name: "Iron" },
  { id: "bronze", name: "Bronze" },
  { id: "silver", name: "Silver" },
  { id: "gold", name: "Gold" },
  { id: "platinum", name: "Platinum" },
  { id: "diamond", name: "Diamond" },
  { id: "master", name: "Master" },
  { id: "grandmaster", name: "Grandmaster" },
  { id: "challenger", name: "Challenger" },
]

export function FilterSystem() {
  const [selectedSet, setSelectedSet] = useState("set13")
  const [selectedRank, setSelectedRank] = useState("all")
  const [selectedTraits, setSelectedTraits] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const toggleTrait = (trait: string) => {
    setSelectedTraits((prev) => (prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]))
  }

  const clearFilters = () => {
    setSelectedTraits([])
    setSearchQuery("")
    setSelectedRank("all")
  }

  return (
    <Card className="mb-8 border-tft-cyan/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-tft-cyan" />
            <h3 className="text-lg font-semibold">Bộ lọc thông minh</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-tft-cyan"
          >
            <X className="h-4 w-4 mr-1" />
            Xóa bộ lọc
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-6">
          {/* Set Selection */}
          <div>
            <label className="text-sm font-medium mb-2 block">Mùa</label>
            <Select value={selectedSet} onValueChange={setSelectedSet}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sets.map((set) => (
                  <SelectItem key={set.id} value={set.id}>
                    {set.name} {set.current && <Badge className="ml-2 text-xs">Hiện tại</Badge>}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Rank Selection */}
          <div>
            <label className="text-sm font-medium mb-2 block">Rank</label>
            <Select value={selectedRank} onValueChange={setSelectedRank}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ranks.map((rank) => (
                  <SelectItem key={rank.id} value={rank.id}>
                    {rank.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-2 block">Tìm kiếm đội hình</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm theo tên đội hình, champion..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Traits Filter */}
        <div>
          <label className="text-sm font-medium mb-3 block">Tộc - Hệ</label>
          <div className="flex flex-wrap gap-2">
            {traits.map((trait) => (
              <Badge
                key={trait}
                variant={selectedTraits.includes(trait) ? "default" : "secondary"}
                className={`cursor-pointer transition-all ${
                  selectedTraits.includes(trait)
                    ? "bg-tft-cyan text-black hover:bg-tft-cyan/80"
                    : "hover:bg-tft-cyan/20 hover:text-tft-cyan"
                }`}
                onClick={() => toggleTrait(trait)}
              >
                {trait}
              </Badge>
            ))}
          </div>
        </div>

        {/* Active Filters */}
        {(selectedTraits.length > 0 || searchQuery || selectedRank !== "all") && (
          <div className="mt-4 pt-4 border-t border-tft-cyan/20">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Bộ lọc đang áp dụng:</span>
              {selectedRank !== "all" && (
                <Badge variant="outline" className="text-tft-gold border-tft-gold">
                  {ranks.find((r) => r.id === selectedRank)?.name}
                </Badge>
              )}
              {searchQuery && (
                <Badge variant="outline" className="text-tft-cyan border-tft-cyan">
                  "{searchQuery}"
                </Badge>
              )}
              <span className="text-tft-gold">{selectedTraits.length} tộc-hệ</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
