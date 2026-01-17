# models.py
class Machinery:
    def __init__(self, id, name, type, availability):
        self.id = id
        self.name = name
        self.type = type
        self.availability = availability

class Labor:
    def __init__(self, id, name, job_title, available_hours):
        self.id = id
        self.name = name
        self.job_title = job_title
        self.available_hours = available_hours
