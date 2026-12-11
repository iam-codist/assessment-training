-- Run once after schema.sql; a second run fails visibly rather than duplicating rows.
BEGIN;
INSERT INTO services (slug,title,description,icon,accent) VALUES
('web','Web Development','We build modern, responsive and scalable web applications.','Globe','orange'),
('mobile','Mobile Development','We develop reliable and user-friendly mobile applications.','Smartphone','lime'),
('cloud','Cloud Solutions','We help businesses build secure and scalable cloud infrastructure.','Cloud','sky'),
('ai-automation','AI & Automation','Intelligent business automation solutions.','Bot','amber');
INSERT INTO service_features (service_id,position,feature)
SELECT s.id, f.position, f.feature
FROM (VALUES
('web',0,'Frontend Development'),('web',1,'Backend Development'),('web',2,'E-commerce Solutions'),('web',3,'API Integration'),
('mobile',0,'Android Development'),('mobile',1,'iOS Development'),('mobile',2,'Cross-platform Applications'),('mobile',3,'Mobile UI/UX'),
('cloud',0,'Cloud Migration'),('cloud',1,'AWS Solutions'),('cloud',2,'DevOps'),('cloud',3,'Infrastructure Management'),
('ai-automation',0,'Generative AI'),('ai-automation',1,'AI Agents'),('ai-automation',2,'Workflow Automation')
) AS f(slug,position,feature)
JOIN services s ON s.slug=f.slug;
COMMIT;
