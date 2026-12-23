// Just enough Python to read and follow the code in AI-103. Not a certification.
// `code` appears under the question. `codeChoices` shows the choices as code too.

const PYTHON = 'https://docs.python.org/3'
const LEARN = 'https://learn.microsoft.com/en-us'

const python = (title, path) => ({ title: `Python docs: ${title}`, url: `${PYTHON}/${path}` })

const SDK_PATTERNS = {
  title: 'Azure libraries for Python usage patterns',
  url: `${LEARN}/azure/developer/python/sdk/azure-sdk-library-usage-patterns`,
}
const RUNTIME = {
  title: 'Agent runtime components',
  url: `${LEARN}/azure/foundry/agents/concepts/runtime-components`,
}

const CORE = 'Python fundamentals'
const DATA = 'Lists, dictionaries and JSON'
const AZURE = 'Reading AI-103 code'

const questions = [
  // ── Python fundamentals ─────────────────────────────────────────────────
  {
    id: 1,
    category: CORE,
    objective: 'Variables and f-strings',
    question: 'A variable is a name for a value. The f before the quotes makes this an "f-string". What does this print?',
    code: `model = "small"
count = 3
print(f"Using {model}, {count} times")`,
    choices: ['Using {model}, {count} times', 'Using small, 3 times', 'Using model, count times', 'Using "small", "3" times'],
    codeChoices: true,
    answer: 1,
    explanation:
      'In an f-string, Python replaces anything inside curly braces with its value. Without the f, the braces and names would print exactly as typed. AI code uses f-strings all the time to build prompts.',
    docs: python('Formatted string literals', 'tutorial/inputoutput.html#formatted-string-literals'),
  },
  {
    id: 2,
    category: CORE,
    objective: 'Text and numbers',
    question: 'Quotes make a value text (a "string"), even if it looks like a number. What happens when this runs?',
    code: `retries = "3"
print(retries + 1)`,
    choices: ['It prints 4', 'It prints 31', 'It stops with a TypeError', 'It prints 3 + 1'],
    answer: 2,
    explanation:
      'Python will not guess how to add text to a number, so it raises a TypeError. Convert the text first: int(retries) + 1 gives 4. This often comes up with settings read from the environment, which always arrive as text.',
    docs: python('Exceptions', 'tutorial/errors.html#exceptions'),
  },
  {
    id: 3,
    category: CORE,
    objective: 'if, elif and else',
    question: 'Python checks these conditions from top to bottom. The symbol >= means "greater than or equal to". What does this print?',
    code: `score = 4

if score >= 5:
    print("great")
elif score >= 3:
    print("pass")
else:
    print("fail")`,
    choices: ['pass', 'great', 'fail', 'pass, then fail'],
    codeChoices: true,
    answer: 0,
    explanation:
      '4 is not at least 5, so Python moves on to elif, short for "else if". 4 is at least 3, so it prints "pass" and skips the rest. Only one branch ever runs.',
    docs: python('if statements', 'tutorial/controlflow.html#if-statements'),
  },
  {
    id: 4,
    category: CORE,
    objective: 'Loops and indentation',
    question: 'The indented line is inside the loop. The last line is not. What does this print?',
    code: `total = 0
for n in [1, 2, 3]:
    total = total + n
print(total)`,
    choices: ['0', '3', '1, 3 and 6, on separate lines', '6'],
    answer: 3,
    explanation:
      'The loop runs once for each number, and total goes 1, 3, 6. The print is not indented, so it runs once, after the loop. If you indented it, you would see all three values. In Python, the spaces at the start of a line change what the code does.',
    docs: python('for statements', 'tutorial/controlflow.html#for-statements'),
  },
  {
    id: 5,
    category: CORE,
    objective: 'Functions and default values',
    question: 'A function is a reusable block of code. This one has a default value for model. What does this print?',
    code: `def ask(prompt, model="small"):
    return f"{model}: {prompt}"

print(ask("Hi", model="large"))`,
    choices: ['small: Hi', 'Hi: large', 'large: Hi', 'model: prompt'],
    codeChoices: true,
    answer: 2,
    explanation:
      'The default is used only when you leave the argument out. Here model="large" replaces it. Calling ask("Hi") would give "small: Hi". Passing arguments by name like this is called using keyword arguments, and Azure code does it everywhere.',
    docs: python('Default argument values', 'tutorial/controlflow.html#default-argument-values'),
  },
  {
    id: 6,
    category: CORE,
    objective: 'Returning a value',
    question: 'Look closely at what the function does with its result. What does this print?',
    code: `def add(a, b):
    a + b

print(add(2, 3))`,
    choices: ['None', '5', 'a + b', '0'],
    codeChoices: true,
    answer: 0,
    explanation:
      'The function works out 5, but never hands it back. A function without a return statement gives you None, which is Python for "no value". To fix it, write return a + b. If you see None where you expected an answer, look for a missing return.',
    docs: python('Defining functions', 'tutorial/controlflow.html#defining-functions'),
  },
  {
    id: 7,
    category: CORE,
    objective: 'Imports',
    question: 'Many AI-103 code samples begin with a line like this. What does it do?',
    code: `from azure.identity import DefaultAzureCredential`,
    choices: [
      'Downloads and installs the Azure Identity package',
      'Signs you in to Azure',
      'Makes one item from an installed package available in this file',
      'Copies your Azure password into the program',
    ],
    answer: 2,
    explanation:
      'An import makes code that is already installed available in your file. Here it brings in one item, DefaultAzureCredential, from the azure.identity module. Installing is a separate step, done with pip. Nothing signs in until your code uses the credential.',
    docs: python('Modules', 'tutorial/modules.html#more-on-modules'),
  },

  // ── Lists, dictionaries and JSON ────────────────────────────────────────
  {
    id: 8,
    category: DATA,
    objective: 'Lists',
    question: 'A list holds items in order, inside square brackets. What does this print?',
    code: `models = ["router", "small", "large"]
print(models[1])`,
    choices: ['router', 'large', '1', 'small'],
    codeChoices: true,
    answer: 3,
    explanation:
      'Python counts from 0, so models[0] is "router" and models[1] is "small". You will often see [0] in AI code, meaning "take the first result".',
    docs: python('Lists', 'tutorial/introduction.html#lists'),
  },
  {
    id: 9,
    category: DATA,
    objective: 'Dictionaries inside dictionaries',
    question: 'A dictionary stores values under names, called keys. Here one dictionary sits inside another. Which line gets the number 120?',
    code: `result = {
    "answer": "Hello",
    "usage": {"total_tokens": 120},
}`,
    choices: ['result["total_tokens"]', 'result["usage"]["total_tokens"]', 'result["usage", 120]', 'result[1]["total_tokens"]'],
    codeChoices: true,
    answer: 1,
    explanation:
      'Go one level at a time: result["usage"] gives the inner dictionary, then ["total_tokens"] gives 120. The key total_tokens does not exist at the outer level, and a dictionary is looked up by key, not by position.',
    docs: python('Dictionaries', 'tutorial/datastructures.html#dictionaries'),
  },
  {
    id: 10,
    category: DATA,
    objective: 'Missing keys',
    question: 'The key "top_p" is not in this dictionary. What does this print?',
    code: `settings = {"temperature": 0.2}
print(settings.get("top_p", 1))`,
    choices: ['1', '0.2', 'None', 'KeyError'],
    codeChoices: true,
    answer: 0,
    explanation:
      'get() looks for the key and returns your fallback value, here 1, if the key is missing. With no fallback you would get None. Writing settings["top_p"] instead would stop the program with a KeyError.',
    docs: python('dict.get', 'library/stdtypes.html#dict.get'),
  },
  {
    id: 11,
    category: DATA,
    objective: 'A list of messages',
    question: 'Chats are often stored as a list of dictionaries, like this. The symbol == means "is equal to". What does this print?',
    code: `messages = [
    {"role": "system", "content": "Be brief."},
    {"role": "user", "content": "What is RAG?"},
]

for m in messages:
    if m["role"] == "user":
        print(m["content"])`,
    choices: ['Be brief.', 'user', 'What is RAG?', 'Be brief. What is RAG?'],
    codeChoices: true,
    answer: 2,
    explanation:
      'The loop takes each message in turn and calls it m. Only the second has the role "user", so only its content prints. One = sets a value, and two == compare values.',
    docs: python('for statements', 'tutorial/controlflow.html#for-statements'),
  },
  {
    id: 12,
    category: DATA,
    objective: 'List comprehensions',
    question: 'This shortcut builds a new list from an old one. Read it as "t name, for each t in tools". What does this print?',
    code: `tools = [{"name": "search"}, {"name": "email"}]
print([t["name"] for t in tools])`,
    choices: ["{'name': 'search'}", "['search', 'email']", "['name', 'name']", 'search'],
    codeChoices: true,
    answer: 1,
    explanation:
      'It visits each dictionary in tools, takes its "name", and collects the results in a new list. This is called a list comprehension. A normal for loop could do the same job in a few more lines.',
    docs: python('List comprehensions', 'tutorial/datastructures.html#list-comprehensions'),
  },
  {
    id: 13,
    category: DATA,
    objective: 'Reading JSON',
    question:
      'When a model asks your app to run a function, it sends the arguments as JSON, which is text. After import json, which line gets A17 out of it?',
    code: `arguments = '{"order_id": "A17"}'`,
    choices: ['arguments["order_id"]', 'json.dumps(arguments)["order_id"]', 'arguments.order_id', 'json.loads(arguments)["order_id"]'],
    codeChoices: true,
    answer: 3,
    explanation:
      'It looks like a dictionary, but the outer quotes make it plain text. json.loads turns the text into a real dictionary, and then you can use the key. A memory trick: the s in loads and dumps stands for "string".',
    docs: python('json.loads', 'library/json.html#json.loads'),
  },
  {
    id: 14,
    category: DATA,
    objective: 'Writing JSON',
    question: 'This goes the other way, from a Python dictionary to JSON text. What does it print?',
    code: `import json

print(json.dumps({"found": True}))`,
    choices: ['{"found": true}', "{'found': True}", 'found: True', 'True'],
    codeChoices: true,
    answer: 0,
    explanation:
      'json.dumps creates JSON text, so Python\'s True becomes JSON\'s true, and the quotes are double quotes. You use this to send the result of a function back to the model.',
    docs: python('json.dumps', 'library/json.html#json.dumps'),
  },

  // ── Reading AI-103 code ─────────────────────────────────────────────────
  {
    id: 15,
    category: AZURE,
    objective: 'Installing packages',
    question: 'You run a sample and see this error. What is the most likely fix?',
    code: `ModuleNotFoundError: No module named 'azure.identity'`,
    choices: [
      'Create a new Azure subscription',
      'Run pip install azure-identity in the environment you are using',
      'Delete the import line from the sample',
      'Ask an administrator for a Foundry role',
    ],
    answer: 1,
    explanation:
      'The package is not installed in the Python environment that ran the code. If you did install it, you may have used a different virtual environment. A virtual environment is a separate set of packages for one project, and you need to activate it first.',
    docs: SDK_PATTERNS,
  },
  {
    id: 16,
    category: AZURE,
    objective: 'Settings from the environment',
    question: 'Samples often read settings this way. What happens if PROJECT_ENDPOINT has not been set on the computer?',
    code: `import os

endpoint = os.environ["PROJECT_ENDPOINT"]`,
    choices: [
      'Python asks you to type the value',
      'endpoint becomes an empty string',
      'Azure fills in the default endpoint',
      'The program stops with a KeyError',
    ],
    answer: 3,
    explanation:
      'os.environ works like a dictionary of settings stored outside your code, so a missing name raises a KeyError. Keeping settings there means the same code can run on your laptop and in Azure with different values.',
    docs: python('os.environ', 'library/os.html#os.environ'),
  },
  {
    id: 17,
    category: AZURE,
    objective: 'Creating a client',
    question: 'This is the usual first step in a Foundry app. What is project after this runs?',
    code: `project = AIProjectClient(
    endpoint=PROJECT_ENDPOINT,
    credential=DefaultAzureCredential(),
)`,
    choices: [
      'A client object, which your code uses to call the Foundry project',
      'A new Foundry project, just created in your Azure subscription',
      'A list of all the agents in the project',
      'Text that contains the project endpoint and password',
    ],
    answer: 0,
    explanation:
      'The client is an object in your program that knows where the project is and how to sign in. Creating it does not create anything in Azure. You then call its methods, such as project.agents.create_version(...).',
    docs: RUNTIME,
  },
  {
    id: 18,
    category: AZURE,
    objective: 'DefaultAzureCredential',
    question: 'Why do Microsoft samples use DefaultAzureCredential() instead of a password or key?',
    code: `credential = DefaultAzureCredential()`,
    choices: [
      'It creates a new API key each time the program runs',
      'It lets anyone use the app without signing in',
      'It tries several sign-in methods in order, so no secret goes in the code',
      'It gives the program the Owner role',
    ],
    answer: 2,
    explanation:
      'It works through a chain of options, such as a managed identity in Azure or your az login on a laptop, until one succeeds. The same code runs in both places. It proves who you are, and your roles still decide what you can do.',
    docs: {
      title: 'Credential chains in the Azure Identity library',
      url: `${LEARN}/azure/developer/python/sdk/authentication/credential-chains`,
    },
  },
  {
    id: 19,
    category: AZURE,
    objective: 'Objects and attributes',
    question: 'response is an object, not a dictionary. Which line prints the text of the answer, as in the Foundry samples?',
    code: `response = openai.responses.create(
    input="What is RAG?",
    conversation=conversation.id,
)`,
    choices: ['print(response["output_text"])', 'print(response.output_text)', 'print(output_text)', 'print("response.output_text")'],
    codeChoices: true,
    answer: 1,
    explanation:
      'Use a dot to read a value that belongs to an object, just like conversation.id in the code above. Square brackets with a name are for dictionaries. The version in quotes would print those exact words.',
    docs: {
      title: 'Function calling with Foundry agents',
      url: `${LEARN}/azure/foundry/agents/how-to/tools/function-calling`,
    },
  },
  {
    id: 20,
    category: AZURE,
    objective: 'Handling errors',
    question: 'Suppose the sign-in fails, and Azure raises a ClientAuthenticationError inside the try block. What happens?',
    code: `try:
    containers = list(blob_service.list_containers())
    print("Done")
except ClientAuthenticationError:
    print("Sign-in failed")`,
    choices: [
      'It prints "Done", then "Sign-in failed"',
      'The program stops, and prints nothing',
      'It tries again until the sign-in works',
      'It prints only "Sign-in failed"',
    ],
    answer: 3,
    explanation:
      'When an error happens, Python leaves the try block at once, so "Done" is skipped. It then runs the matching except block. A different kind of error would not match, and would still stop the program.',
    docs: {
      title: 'Handle errors from the Azure SDK for Python',
      url: `${LEARN}/azure/developer/python/sdk/fundamentals/errors`,
    },
  },
  {
    id: 21,
    category: AZURE,
    objective: 'with blocks',
    question: 'What does the with block add here?',
    code: `with open("notes.txt") as file:
    text = file.read()

print(text)`,
    choices: [
      'It closes the file for you when the block ends, even after an error',
      'It creates the file if it does not exist',
      'It keeps the file open until the program ends',
      'It runs the block once for each line in the file',
    ],
    answer: 0,
    explanation:
      'with handles the clean-up, so you cannot forget it. Foundry samples do the same with clients: with AIProjectClient(...) as project. The indented lines can use the file or client, and it is closed after them.',
    docs: python('Predefined clean-up actions', 'tutorial/errors.html#predefined-clean-up-actions'),
  },
  {
    id: 22,
    category: AZURE,
    objective: 'async and await',
    question: 'agent.run is an async function, which means it can wait for a reply without blocking other work. What is wrong with this code?',
    code: `async def main():
    result = agent.run("Hi")
    print(result)`,
    choices: [
      'async functions cannot use print',
      'main must have a return statement',
      'It needs await before agent.run("Hi")',
      'The text "Hi" must be JSON',
    ],
    answer: 2,
    explanation:
      'Without await, you get a "coroutine" object, which is a call that has not run yet, instead of the reply. Write result = await agent.run("Hi"). You can only use await inside an async def function, and asyncio.run(main()) starts it all.',
    docs: python('Coroutines and tasks', 'library/asyncio-task.html#coroutines'),
  },
  {
    id: 23,
    category: AZURE,
    objective: 'Type hints',
    question: 'Functions written as agent tools often look like this. What do ": str" and "-> str" tell you?',
    code: `def get_weather(location: str) -> str:
    """Get the weather for a given location."""
    return f"Sunny in {location}"`,
    choices: [
      'Python converts any location into text',
      'The function takes text and should return text',
      'The function can run only once',
      'location is optional',
    ],
    answer: 1,
    explanation:
      'These are type hints: text in, text out. Python does not enforce them by itself, but editors use them, and agent frameworks can use them to describe the tool to the model. The line in triple quotes is a docstring, which explains what the function does.',
    docs: python('Function annotations', 'tutorial/controlflow.html#function-annotations'),
  },
  {
    id: 24,
    category: AZURE,
    objective: 'Putting it together: running a function for the model',
    question: 'This brings several ideas together. The two stars unpack a dictionary into named arguments. What does this print?',
    code: `import json

def get_status(order_id):
    return f"{order_id} has shipped"

arguments = '{"order_id": "A17"}'
print(get_status(**json.loads(arguments)))`,
    choices: ['order_id has shipped', '{"order_id": "A17"} has shipped', '**A17 has shipped', 'A17 has shipped'],
    codeChoices: true,
    answer: 3,
    explanation:
      'json.loads turns the text into a dictionary, and ** turns the dictionary into order_id="A17". So this is the same as get_status(order_id="A17"). Microsoft\'s function calling sample uses this same pattern. If you can follow this one, you are ready for AI-103 code.',
    docs: python('Unpacking argument lists', 'tutorial/controlflow.html#unpacking-argument-lists'),
  },
]

export default {
  id: 'python-basics',
  code: 'Python',
  name: 'Python basics for AI-103',
  passThreshold: 80,
  note: 'Start here if Python is new to you. The questions build on each other, so do Full practice first.',
  questions,
}
