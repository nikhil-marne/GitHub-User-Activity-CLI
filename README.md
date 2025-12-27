# GitHub User Activity CLI

A simple command-line interface tool to fetch and display recent GitHub activity for any user. Built with Node.js and the GitHub REST API.

## 🚀 Features

- Fetch recent activity for any GitHub user
- Display various event types (pushes, issues, pull requests, forks, etc.)
- Clean, readable terminal output
- Comprehensive error handling
- No external dependencies (uses native Node.js `fetch`)

## 📋 Requirements

- Node.js 18.0.0 or higher (for native `fetch` support)
- Internet connection to access GitHub API

## 🔧 Installation

1. Clone the repository:
```bash
git clone https://github.com/nikhil-marne/GitHub-User-Activity-CLI.git
cd GitHub-User-Activity-CLI
```

2. Make the script executable (optional):
```bash
chmod +x github-activity.js
```

## 💻 Usage

Run the script with a GitHub username as an argument:

```bash
node github-activity.js <username>
```

### Examples

```bash
# Fetch activity for user "octocat"
node github-activity.js octocat

# Fetch activity for user "torvalds"
node github-activity.js torvalds
```

### Sample Output

```
- Pushed to main at nikhil-marne/User-Management-System
- Opened issue #1 in Lost-sudo/Task-Tracker
- Created branch "main" in nikhil-marne/Task-Tracker-CLI
- Opened issue #25629 in oven-sh/bun
- Forked nategood/httpful
- Opened pull request #313 in nategood/httpful
```

## 📚 Supported Event Types

The CLI currently supports the following GitHub events:

| Event Type | Description |
|------------|-------------|
| `PushEvent` | When commits are pushed to a repository |
| `IssuesEvent` | When an issue is opened, closed, or edited |
| `PullRequestEvent` | When a pull request is opened, closed, or merged |
| `CreateEvent` | When a branch or tag is created |
| `ForkEvent` | When a repository is forked |
| `WatchEvent` | When a repository is starred |

## ⚠️ Error Handling

The CLI handles various error scenarios:

- **Invalid Username**: Displays "User Not Found" message
- **No Arguments**: Shows "No arguments provided" message
- **API Errors**: Displays HTTP status and error message
- **Network Issues**: Shows connection error details
- **No Activity**: Displays "No recent activity found" message

## 🛠️ Technical Details

- **API Endpoint**: `https://api.github.com/users/<username>/events`
- **Rate Limiting**: GitHub API allows 60 requests per hour for unauthenticated requests
- **Response Limit**: Returns up to 30 most recent events
- **User-Agent**: Required header included for GitHub API compliance

## 📁 Project Structure

```
GitHub-User-Activity-CLI/
│
├── github-activity.js    # Main CLI script
└── README.md            # Project documentation
```

## 🔍 Code Overview

The application consists of two main functions:

1. **`fetchGitHubActivity(username)`**
   - Fetches user events from GitHub API
   - Handles HTTP errors and network failures
   - Returns parsed JSON data

2. **`githubActivity(args)`**
   - Processes command-line arguments
   - Formats and displays activity events
   - Handles different event types with appropriate formatting

## 🚧 Known Limitations

- Commit counts are not displayed in push events (not available in the events API endpoint)
- Only displays the 30 most recent events (GitHub API limitation)
- Unauthenticated requests have a rate limit of 60 requests/hour

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Add authentication support for higher rate limits
- [ ] Filter activity by event type
- [ ] Add date range filtering
- [ ] Export activity to JSON/CSV
- [ ] Add colorized output
- [ ] Support for organization activity

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Project inspired by [roadmap.sh](https://roadmap.sh/projects/github-user-activity)
- Built using the [GitHub REST API](https://docs.github.com/en/rest)

## 👤 Author

**Nikhil Marne**
- GitHub: [@nikhil-marne](https://github.com/nikhil-marne)

## 📞 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/nikhil-marne/GitHub-User-Activity-CLI/issues) on GitHub.

---

⭐ If you find this project useful, please consider giving it a star!