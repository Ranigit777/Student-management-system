#student={"id":101, "name":"John", "age":20, "Course":"Python", "marks":90}
#print("The student Details are:", student)
#print("The student ID is:", student['id'])
#print("The student Name is:", student['name'])
#student.update({"grade": "A"})
#print("Updated Student details are:", student)
#del student["age"]

#6. Sorting
#sorted_student=sorted(student.items())
#print(sorted_student)

# Student Management System using Python Data Structures

# Student Management System without using any library

students = []
deleted_stack = []
request_queue = []


# Add Student
def add_student():
    student = {
        "id": int(input("Enter Student ID: ")),
        "name": input("Enter Student Name: "),
        "age": int(input("Enter Age: ")),
        "course": input("Enter Course: "),
        "marks": float(input("Enter Marks: ")),
        "attendance": 0
    }

    students.append(student)
    print("Student Added Successfully!\n")


# View Students
def view_students():
    if len(students) == 0:
        print("No student records found.\n")
        return

    print("\n----- Student Records -----")

    for student in students:
        print("ID:", student["id"])
        print("Name:", student["name"])
        print("Age:", student["age"])
        print("Course:", student["course"])
        print("Marks:", student["marks"])
        print("Attendance:", student["attendance"])
        print("---------------------------")


# Search Student
def search_student():
    choice = input("Search by ID or Name (id/name): ")

    found = False

    if choice == "id":
        sid = int(input("Enter Student ID: "))

        for student in students:
            if student["id"] == sid:
                print(student)
                found = True

    elif choice == "name":
        name = input("Enter Student Name: ")

        for student in students:
            if student["name"].lower() == name.lower():
                print(student)
                found = True

    if found == False:
        print("Student not found.\n")


# Update Student
def update_student():
    sid = int(input("Enter Student ID to Update: "))

    for student in students:
        if student["id"] == sid:
            student["name"] = input("Enter New Name: ")
            student["age"] = int(input("Enter New Age: "))
            student["course"] = input("Enter New Course: ")
            student["marks"] = float(input("Enter New Marks: "))

            print("Student Updated Successfully!\n")
            return

    print("Student not found.\n")


# Delete Student
def delete_student():
    sid = int(input("Enter Student ID to Delete: "))

    for student in students:
        if student["id"] == sid:
            deleted_stack.append(student)
            students.remove(student)

            print("Student Deleted Successfully!\n")
            return

    print("Student not found.\n")


# Undo Delete using Stack
def undo_delete():
    if len(deleted_stack) > 0:
        student = deleted_stack.pop()
        students.append(student)

        print("Deleted Student Restored!\n")
    else:
        print("No deleted records found.\n")


# Sort Students
def sort_students():
    choice = input("Sort by name/marks/id: ")

    n = len(students)

    for i in range(n):
        for j in range(i + 1, n):

            if choice == "name":
                if students[i]["name"] > students[j]["name"]:
                    students[i], students[j] = students[j], students[i]

            elif choice == "marks":
                if students[i]["marks"] < students[j]["marks"]:
                    students[i], students[j] = students[j], students[i]

            elif choice == "id":
                if students[i]["id"] > students[j]["id"]:
                    students[i], students[j] = students[j], students[i]

    print("\nStudents Sorted Successfully!\n")


# Attendance Management
def mark_attendance():
    sid = int(input("Enter Student ID: "))

    for student in students:
        if student["id"] == sid:
            student["attendance"] += 1

            print("Attendance Marked Successfully!\n")
            return

    print("Student not found.\n")


# Queue Operations
def add_request():
    request = input("Enter Student Request: ")
    request_queue.append(request)

    print("Request Added Successfully!\n")


def process_request():
    if len(request_queue) > 0:
        request = request_queue.pop(0)

        print("Processing Request:", request)
    else:
        print("No requests available.\n")


# Main Program
while True:

    print("\n===== Student Management System =====")
    print("1. Add Student")
    print("2. View Students")
    print("3. Search Student")
    print("4. Update Student")
    print("5. Delete Student")
    print("6. Undo Delete")
    print("7. Sort Students")
    print("8. Mark Attendance")
    print("9. Add Request")
    print("10. Process Request")
    print("11. Exit")

    choice = input("Enter Your Choice: ")

    if choice == "1":
        add_student()

    elif choice == "2":
        view_students()

    elif choice == "3":
        search_student()

    elif choice == "4":
        update_student()

    elif choice == "5":
        delete_student()

    elif choice == "6":
        undo_delete()

    elif choice == "7":
        sort_students()

    elif choice == "8":
        mark_attendance()

    elif choice == "9":
        add_request()

    elif choice == "10":
        process_request()

    elif choice == "11":
        print("Program Exited Successfully!")
        break

    else:
        print("Invalid Choice! Try Again.\n")