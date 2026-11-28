-- MYT-113: a project without a genre has NULL, never an empty string.
-- Before MYT-113 an edit could store '' as the genre; new writes store NULL.
UPDATE projects SET genre = NULL WHERE btrim(genre) = '';
