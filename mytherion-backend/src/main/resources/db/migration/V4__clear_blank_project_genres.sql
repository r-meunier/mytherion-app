-- MYT-113: a project without a genre has NULL, never an empty string.
-- Before MYT-113 an edit could store '' as the genre; new writes store NULL.
-- V4 rather than V3: V3 is taken by the story migration on MYT-94.
UPDATE projects SET genre = NULL WHERE btrim(genre) = '';
