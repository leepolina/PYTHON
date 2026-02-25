def check_console_log():
    code = input("Write down your code")

    if ("console.log") in code:
        print("'console.log' was found in your code")
    else:{
        print("'console.log' wasn't found in your code")
        }
    
print(check_console_log())