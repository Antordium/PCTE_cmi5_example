// ==========================================
// CMI5 LAUNCH HANDLING
// ==========================================
let cmi5Initialized = false;
let cmi5Endpoint = null;
let cmi5Auth = null;
let cmi5Actor = null;
let cmi5Registration = null;
let cmi5ActivityId = null;
let cmi5SessionId = null;

async function initCmi5() {
    try {
        // Parse URL parameters from LMS launch
        const urlParams = new URLSearchParams(window.location.search);
        const fetchUrl = urlParams.get('fetch');
        cmi5Endpoint = urlParams.get('endpoint');
        cmi5Actor = urlParams.get('actor');
        cmi5Registration = urlParams.get('registration');
        cmi5ActivityId = urlParams.get('activityId');

        if (fetchUrl) {
            // Fetch auth token from LMS
            const response = await fetch(fetchUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });

            if (response.ok) {
                const data = await response.json();
                cmi5Auth = data['auth-token'] || data.auth;
                cmi5Initialized = true;

                // Send initialized statement
                await sendCmi5Statement('http://adlnet.gov/expapi/verbs/initialized');
                console.log('cmi5 initialized successfully');
            }
        } else if (cmi5Endpoint) {
            // Some LMS pass auth directly
            cmi5Auth = urlParams.get('auth');
            if (cmi5Auth) {
                cmi5Initialized = true;
                await sendCmi5Statement('http://adlnet.gov/expapi/verbs/initialized');
                console.log('cmi5 initialized with direct auth');
            }
        }
    } catch (error) {
        console.log('cmi5 init error (running standalone):', error);
    }
}

async function sendCmi5Statement(verb, result = null) {
    if (!cmi5Initialized || !cmi5Endpoint) return;

    try {
        const statement = {
            actor: JSON.parse(decodeURIComponent(cmi5Actor)),
            verb: {
                id: verb,
                display: { 'en-US': verb.split('/').pop() }
            },
            object: {
                id: cmi5ActivityId,
                objectType: 'Activity'
            },
            context: {
                registration: cmi5Registration
            }
        };

        if (result) {
            statement.result = result;
        }

        await fetch(cmi5Endpoint + 'statements', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Basic ' + cmi5Auth,
                'X-Experience-API-Version': '1.0.3'
            },
            body: JSON.stringify(statement)
        });
    } catch (error) {
        console.log('cmi5 statement error:', error);
    }
}

async function completeCmi5(passed, score) {
    if (!cmi5Initialized) return;

    // Send completed statement
    await sendCmi5Statement('http://adlnet.gov/expapi/verbs/completed');

    // Send passed or failed
    const verb = passed
        ? 'http://adlnet.gov/expapi/verbs/passed'
        : 'http://adlnet.gov/expapi/verbs/failed';

    await sendCmi5Statement(verb, {
        score: { scaled: score / 100 },
        success: passed,
        completion: true
    });

    // Send terminated
    await sendCmi5Statement('http://adlnet.gov/expapi/verbs/terminated');
}

// Initialize cmi5 on page load
initCmi5();

// ==========================================
// xAPI / cmi5 Statement Helper
// ==========================================
function sendXAPI(verb, obj, extra = {}) {
    const statement = {
        verb: verb,
        object: obj,
        timestamp: new Date().toISOString(),
        ...extra
    };
    console.log('xAPI Statement:', statement);

    // Send cmi5 statements for key events
    if (cmi5Initialized) {
        if (verb === 'completed' && obj === 'video') {
            sendCmi5Statement('http://adlnet.gov/expapi/verbs/progressed');
        }
    }
}
