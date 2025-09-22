-- Link payments to a specific application, and add helpful indexes

ALTER TABLE IF EXISTS payments
ADD COLUMN IF NOT EXISTS application_id INTEGER REFERENCES applications(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_payments_application_id ON payments(application_id);
CREATE INDEX IF NOT EXISTS idx_applications_student_course ON applications(student_id, course_id);


