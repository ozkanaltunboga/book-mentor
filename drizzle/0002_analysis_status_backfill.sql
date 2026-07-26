UPDATE `books`
SET
  `analysis_stage` = 'completed',
  `analysis_progress` = 100,
  `completed_at` = COALESCE(`completed_at`, `updated_at`)
WHERE `status` = 'completed';
--> statement-breakpoint

UPDATE `books`
SET
  `analysis_stage` = 'failed',
  `analysis_progress` = CASE
    WHEN `analysis_progress` > 0 THEN `analysis_progress`
    ELSE 5
  END
WHERE `status` = 'failed';
--> statement-breakpoint

UPDATE `books`
SET `analysis_stage` = 'queued', `analysis_progress` = 0
WHERE `status` = 'pending';
