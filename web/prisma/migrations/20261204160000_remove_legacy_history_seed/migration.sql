-- Remove the unsourced legacy History content that the old seed created.
-- Only the seed's own ids are touched; the tables stay so any editor-added rows survive.
DELETE FROM "HistoryFact" WHERE "id" IN ('hf1', 'hf2', 'hf3', 'hf4', 'hf5', 'hf6', 'hf7', 'hf8');
DELETE FROM "HistoryStory" WHERE "id" IN ('hs1', 'hs2', 'hs3', 'hs4', 'hs5', 'hs6');
DELETE FROM "HistoryPillar" WHERE "id" IN ('hp1', 'hp2', 'hp3', 'hp4');
