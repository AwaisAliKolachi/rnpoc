import UIKit
import ReactNativeHost

class ViewController: UIViewController {
  
  override func loadView() {
    if let host = BridgeManager.shared.host {
          self.view = host.view(
              moduleName: "NitroClip",
              initialProperties: [
                "initialURL": BridgeManager.shared.initialURL as Any
              ]
          )
      }
  }

  override func viewDidLoad() {
      super.viewDidLoad()
      // Do any additional setup after loading the view.
  }
}
