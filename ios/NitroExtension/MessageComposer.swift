import Messages
import UIKit

enum MessageComposer {
    static func makeMediaMessage(id: String) -> MSMessage {
        var components = URLComponents()
        components.scheme = "https"
        components.host = "awaisalikolachi.vercel.app"
        components.path = "/clip"
        components.queryItems = [URLQueryItem(name: "id", value: id)]

        guard let url = components.url else {
            assertionFailure("Invalid message URL")
            return MSMessage()
        }

        let layout = MSMessageTemplateLayout()
        layout.caption = "Nitro Clip"
        layout.subcaption = "Tap to open"
        layout.image = UIImage(named: id)

        let message = MSMessage()
        message.url = url
        message.layout = layout

        return message
    }
}
