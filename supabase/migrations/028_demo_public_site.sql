-- Optional demo content for the public website (run after 027). Safe to re-run; it never overwrites a saved site.
insert into ss_site_settings (school_id, published, tagline, about, principal_name, principal_message, facilities, address, phone, email, admissions_open, admissions_note)
select p.school_id, true,
  'Learning with care, from Class 1 to Class 10',
  E'Demo School is a co-educational school with Telugu and English medium sections.\nWe keep classes small so every teacher knows every child by name.\nParents get daily attendance, marks and fee updates on their phone.',
  'Mrs. Lakshmi Devi',
  E'Every child learns in their own way. Our job is to notice that early and help.\nWe invite you to visit the school and meet the teachers before you decide.',
  E'Smart classrooms\nScience and computer labs\nLibrary with Telugu and English books\nPlayground and sports coaching\nSchool bus service\nCCTV-monitored campus',
  'Plot 12, Main Road, Hyderabad, Telangana 500001', '+91 90000 00000', 'office@demoschool.example', true,
  'Admissions are open for the next academic year, Classes 1 to 9.'
from ss_profiles p where p.role = 'admin'
limit 1
on conflict (school_id) do nothing;
