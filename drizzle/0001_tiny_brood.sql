ALTER TABLE `books` ADD `analysis_progress` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `books` ADD `analysis_stage` text DEFAULT 'queued' NOT NULL;--> statement-breakpoint
ALTER TABLE `books` ADD `processing_started_at` text;--> statement-breakpoint
ALTER TABLE `books` ADD `completed_at` text;