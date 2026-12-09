USE campus360;

INSERT INTO roles (id, name, description)
VALUES
  (UUID(), 'SUPER_ADMIN', 'System super administrator'),
  (UUID(), 'ADMIN', 'Campus administrator'),
  (UUID(), 'HOD', 'Head of Department'),
  (UUID(), 'LECTURER', 'Academic lecturer'),
  (UUID(), 'ACADEMIC_OFFICER', 'Academic officer'),
  (UUID(), 'STUDENT', 'Campus student')
AS incoming
ON DUPLICATE KEY UPDATE
  description = incoming.description;
