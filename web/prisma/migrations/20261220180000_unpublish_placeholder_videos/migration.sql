-- Seeded placeholder clips (unrelated YouTube videos credited to local sources) must never stay public.
UPDATE "Video"
SET "published" = false
WHERE "slug" IN (
  'chhath-ghat-supaul-short',
  'madhubani-artist-workshop',
  'makhana-harvest-darbhanga',
  'muzaffarpur-litchi-market',
  'darbhanga-fort-heritage-walk',
  'kosi-embankment-inspection'
)
AND "embedId" IN ('LXb3EKWsInQ', '9bZkp7q19f0', 'aqz-KE-bpKQ', 'kJQP7kiw5Fk', 'EngW7tLk6R8', 'FTQbiNvZqaY');
