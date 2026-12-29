export type Project = { kind: 'work' | 'uni'; name: string; about: string; stack: string; cover: string; color: string }
const p = (kind: Project['kind'], name: string, about: string, stack: string, cover: string, color: string): Project => ({ kind, name, about, stack, cover, color })
export const projects = [
  p('work','Supermarket System','Manage products, inventory, sales and invoices.','React, Spring Boot, MySQL','MARKET','#2447ff'),
  p('work','PlayStation Cafe System','Session tracking, booking and pricing.','Java, JavaFX, MySQL','PLAY','#6a2cf0'),
  p('work','Restaurant Ordering System','Online food ordering and menu management.','Node.js, MongoDB, React','ORDER','#d9431e'),
  p('work','Gym Management System','Manage memberships and attendance.','Spring Boot, MySQL','GYM','#0b8f6a'),
  p('work','Car Rental System','Manage car bookings and customers.','Java, Spring, MySQL','DRIVE','#b01657'),
  p('uni','Student Management System','Manage students and courses.','Java, MySQL','CAMPUS','#1668b0'),
  p('uni','Expense Tracker','Track daily expenses.','React, Firebase','SPEND','#a86b00'),
  p('uni','Healthcare System','Manage patients.','Spring Boot','CARE','#087f91'),
  p('uni','Library System','Manage books.','Java','BOOKS','#7b3f2a'),
  p('uni','E-Learning','Online courses.','React','LEARN','#4338a8'),
  p('uni','Task App','Task management.','MongoDB','TASKS','#3d5a2c'),
]
export const languages = [['Jv','#ff8a3d','Java','Spring Boot, JavaFX'],['JS','#ffd83d','JavaScript','React, Node.js'],['SQL','#3dc6ff','SQL','MySQL'],['</>','#ff5c8a','HTML & CSS','Web interfaces']]
export const colors = ['#2447ff','#ff5c8a','#ffd23f','#3ddc97','#b388ff','#fff']
