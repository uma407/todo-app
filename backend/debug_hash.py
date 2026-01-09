from passlib.context import CryptContext
import sys

print("Testing bcrypt hashing...")
try:
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    hash = pwd_context.hash("password123")
    print("Hash success:", hash)
    print("Verify:", pwd_context.verify("password123", hash))
except Exception as e:
    print("Error:", e)
    import traceback
    traceback.print_exc()
