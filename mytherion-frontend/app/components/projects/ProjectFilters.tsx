"use client";

import { useState } from "react";
import CommandBar, { CommandBarOption } from "../ui/CommandBar";
import { withGenres } from "@/app/config/genres";

interface ProjectFiltersProps {
  /** Genres the user's projects have; ones outside the built-in list are added as filters. */
  storedGenres?: string[];
  onSearchChange?: (query: string) => void;
  onSortChange?: (sort: string) => void;
  onGenreChange?: (genre: string) => void;
  viewMode?: "grid" | "list";
  onViewChange?: (view: "grid" | "list") => void;
  onCreateClick?: () => void;
}

const SORT_OPTIONS: CommandBarOption[] = [
  { value: "date", label: "Date" },
  { value: "name", label: "Name" },
];

export default function ProjectFilters({
  storedGenres = [],
  onSearchChange,
  onSortChange,
  onGenreChange,
  viewMode = "grid",
  onViewChange,
  onCreateClick,
}: ProjectFiltersProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [genre, setGenre] = useState("none");

  const genreOptions: CommandBarOption[] = [
    { value: "none", label: "All Genres" },
    ...withGenres(storedGenres).map((g) => ({ value: g, label: g })),
  ];

  return (
    <CommandBar
      search={search}
      onSearchChange={(q) => {
        setSearch(q);
        onSearchChange?.(q);
      }}
      searchPlaceholder="Filter projects..."
      sortBy={sortBy}
      sortOptions={SORT_OPTIONS}
      onSortChange={(s) => {
        setSortBy(s);
        onSortChange?.(s);
      }}
      selectedFilter={genre}
      filterOptions={genreOptions}
      filterLabel="Genre"
      onFilterChange={(g) => {
        setGenre(g);
        onGenreChange?.(g);
      }}
      viewMode={viewMode}
      onViewChange={onViewChange}
      primaryAction={
        onCreateClick
          ? {
              label: "Create Project",
              icon: "add",
              onClick: onCreateClick,
            }
          : undefined
      }
    />
  );
}
