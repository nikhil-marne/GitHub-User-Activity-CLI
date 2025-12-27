async function fetchGitHubActivity(username) {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/events`, {
            headers: {
                'User-Agent': 'node.js'
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                console.log("User Not Found.");
            } else {
                console.log(`Error: ${response.status} ${response.statusText}`);
            }
            process.exit(1);
        }
        return await response.json();
    } catch (err) {
        console.log(`There was an error: ${err.message}`);
        return [];
    }
}

async function githubActivity(args) {
    const username = args[0]?.trim();

    if (!username) {
        console.log("Please enter a valid username.");
        return;
    }

    const userEvents = await fetchGitHubActivity(username.toLowerCase());

    if (!userEvents || userEvents.length === 0) {
        console.log("No recent activity found.");
        return;
    }

    for (const event of userEvents) {
        let output = "";

        switch (event.type) {
            case "PushEvent":
                {
                    const branch = event.payload.ref.replace("refs/heads/", "");
                    output = `Pushed to ${branch} at ${event.repo.name}`;
                }
                break;
            case "IssuesEvent":
                output = `${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} issue #${event.payload.issue.number} in ${event.repo.name}`;
                break;
            case "PullRequestEvent":
                output = `${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} pull request #${event.payload.number} in ${event.repo.name}`;
                break;
            case "CreateEvent":
                output = `Created ${event.payload.ref_type} "${event.payload.ref || 'main'}" in ${event.repo.name}`;
                break;
            case "ForkEvent":
                output = `Forked ${event.repo.name}`;
                break;
            case "WatchEvent":
                output = `Starred ${event.repo.name}`;
                break;
            default:
                continue;
        }

        if (output) console.log(`- ${output}`);
    }
}

const args = process.argv.slice(2);

if (args.length) {
    githubActivity(args);
} else {
    console.log("No arguments provided.");
}